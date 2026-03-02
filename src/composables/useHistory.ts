import { ref, computed } from 'vue'

export interface HistoryItem {
    id: string
    timestamp: number
    objectName: string
    objectType: 'food' | 'object' | 'other'
    description: string
    confidence: number
    imageDataUrl?: string
    analysisData: {
        summary: string
        details: string
        risks?: string
        tips?: string
        nutrition?: {
            calories?: string
            protein?: string
            carbs?: string
            fat?: string
        }
    }
}

const STORAGE_KEY = 'vizion_ai_history'
const SETTINGS_KEY = 'vizion_ai_settings'

export function useHistory() {
    const history = ref<HistoryItem[]>(loadHistory())
    const isEnabled = ref<boolean>(loadSetting('saveHistory', true))

    function loadHistory(): HistoryItem[] {
        try {
            const raw = localStorage.getItem(STORAGE_KEY)
            return raw ? JSON.parse(raw) : []
        } catch {
            return []
        }
    }

    function saveHistory(items: HistoryItem[]) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
        } catch {
            console.warn('Storage full – could not save history')
        }
    }

    function loadSetting(key: string, defaultValue: boolean): boolean {
        try {
            const raw = localStorage.getItem(SETTINGS_KEY)
            if (!raw) return defaultValue
            const settings = JSON.parse(raw)
            return settings[key] !== undefined ? settings[key] : defaultValue
        } catch {
            return defaultValue
        }
    }

    function saveSetting(key: string, value: boolean) {
        try {
            const raw = localStorage.getItem(SETTINGS_KEY)
            const settings = raw ? JSON.parse(raw) : {}
            settings[key] = value
            localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
        } catch {
            console.warn('Could not save setting')
        }
    }

    function addItem(item: Omit<HistoryItem, 'id' | 'timestamp'>) {
        if (!isEnabled.value) return

        const newItem: HistoryItem = {
            ...item,
            id: generateId(),
            timestamp: Date.now()
        }
        history.value.unshift(newItem)
        // Keep max 100 items
        if (history.value.length > 100) {
            history.value = history.value.slice(0, 100)
        }
        saveHistory(history.value)
        return newItem
    }

    function removeItem(id: string) {
        history.value = history.value.filter(item => item.id !== id)
        saveHistory(history.value)
    }

    function clearAll() {
        history.value = []
        saveHistory([])
    }

    function toggleSaveHistory(enabled: boolean) {
        isEnabled.value = enabled
        saveSetting('saveHistory', enabled)
    }

    function generateId(): string {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
    }

    const sortedHistory = computed(() => {
        return [...history.value].sort((a, b) => b.timestamp - a.timestamp)
    })

    return {
        history: sortedHistory,
        isEnabled,
        addItem,
        removeItem,
        clearAll,
        toggleSaveHistory
    }
}
