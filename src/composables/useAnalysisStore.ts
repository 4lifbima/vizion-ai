import { ref } from 'vue'
import type { AnalysisResult } from './useGeminiAI'

// Global state yang dibagikan antar views
export const capturedImageDataUrl = ref<string | null>(null)
export const analysisResult = ref<AnalysisResult | null>(null)
export const analysisError = ref<string | null>(null)

export function useAnalysisStore() {
    function setImage(dataUrl: string) {
        capturedImageDataUrl.value = dataUrl
    }

    function setResult(result: AnalysisResult) {
        analysisResult.value = result
    }

    function setError(err: string | null) {
        analysisError.value = err
    }

    function clear() {
        capturedImageDataUrl.value = null
        analysisResult.value = null
        analysisError.value = null
    }

    return {
        capturedImageDataUrl,
        analysisResult,
        analysisError,
        setImage,
        setResult,
        setError,
        clear
    }
}
