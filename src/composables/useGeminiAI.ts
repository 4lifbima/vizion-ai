import { ref } from 'vue'

export interface AnalysisResult {
    objectName: string
    objectType: 'food' | 'object' | 'other'
    confidence: number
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
    tags: string[]
}

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

export function useGeminiAI() {
    const isLoading = ref(false)
    const error = ref<string | null>(null)

    async function analyzeImage(imageDataUrl: string, apiKey: string): Promise<AnalysisResult | null> {
        isLoading.value = true
        error.value = null

        try {
            // Convert dataURL to base64
            const base64Data = imageDataUrl.split(',')[1] ?? ''
            const mimeType = imageDataUrl.split(';')[0]?.split(':')[1] ?? 'image/jpeg'

            const prompt = `Kamu adalah VIZION AI, asisten analisis visual yang informatif dan edukatif.

Analisis gambar ini dan berikan respons dalam format JSON yang valid (tidak ada markdown, hanya JSON murni) dengan struktur berikut:

{
  "objectName": "Nama objek yang terdeteksi",
  "objectType": "food | object | other",
  "confidence": 85,
  "summary": "Ringkasan singkat 1-2 kalimat tentang objek ini.",
  "details": "Penjelasan detail tentang objek: fungsi, asal, karakteristik, atau konteks penggunaan. Informatif dan edukatif.",
  "risks": "Risiko atau hal yang perlu diperhatikan (jika ada). Gunakan bahasa netral, tidak menakut-nakuti. Kosongkan jika tidak relevan.",
  "tips": "Tips penggunaan atau konsumsi yang bijak. Kosongkan jika tidak relevan.",
  "nutrition": {
    "calories": "xxx kkal per 100g (hanya jika makanan)",
    "protein": "xx g (hanya jika makanan)",
    "carbs": "xx g (hanya jika makanan)",
    "fat": "xx g (hanya jika makanan)"
  },
  "tags": ["tag1", "tag2", "tag3"]
}

Aturan penting:
- Bahasa Indonesia yang lugas dan mudah dipahami
- Informatif dan edukatif, bukan menakut-nakuti
- Tidak memberikan diagnosis medis
- Confidence score antara 0-100
- ObjectType harus salah satu dari: food, object, other
- Field nutrition hanya diisi jika objectType adalah "food"
- Jika bukan makanan, nutrition boleh dikosongkan atau dihapus
- Berikan setidaknya 3 tags yang relevan`

            const requestBody = {
                contents: [
                    {
                        parts: [
                            {
                                inline_data: {
                                    mime_type: mimeType,
                                    data: base64Data
                                }
                            },
                            {
                                text: prompt
                            }
                        ]
                    }
                ],
                generationConfig: {
                    temperature: 0.4,
                    topK: 32,
                    topP: 0.95,
                    maxOutputTokens: 1024,
                },
                safetySettings: [
                    { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
                    { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
                ]
            }

            const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody)
            })

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}))
                if (response.status === 400) throw new Error('API Key tidak valid atau format permintaan salah.')
                if (response.status === 429) throw new Error('Batas kuota API tercapai. Coba lagi nanti.')
                if (response.status === 403) throw new Error('API Key tidak memiliki akses. Periksa pengaturan API Key.')
                throw new Error(errData?.error?.message || `Error ${response.status}`)
            }

            const data = await response.json()
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''

            // Extract JSON from response
            const jsonMatch = text.match(/\{[\s\S]*\}/)
            if (!jsonMatch) throw new Error('Format respons AI tidak valid.')

            const result: AnalysisResult = JSON.parse(jsonMatch[0])

            // Validate required fields
            if (!result.objectName || !result.objectType || !result.summary) {
                throw new Error('Data analisis tidak lengkap dari AI.')
            }

            // Normalize
            result.confidence = Math.min(100, Math.max(0, result.confidence || 75))
            result.tags = result.tags || []

            return result
        } catch (err: any) {
            error.value = err.message || 'Analisis gagal. Silakan coba lagi.'
            return null
        } finally {
            isLoading.value = false
        }
    }

    return { analyzeImage, isLoading, error }
}
