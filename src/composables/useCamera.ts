import { ref, onUnmounted } from 'vue'

export interface CameraState {
    isReady: boolean
    isCapturing: boolean
    hasPermission: boolean
    error: string | null
    facingMode: 'environment' | 'user'
}

export function useCamera() {
    const videoRef = ref<HTMLVideoElement | null>(null)
    const stream = ref<MediaStream | null>(null)

    const state = ref<CameraState>({
        isReady: false,
        isCapturing: false,
        hasPermission: false,
        error: null,
        facingMode: 'environment'
    })

    async function startCamera(videoEl: HTMLVideoElement, facing: 'environment' | 'user' = 'environment') {
        state.value.error = null
        state.value.isReady = false

        // Cek apakah mediaDevices tersedia (butuh HTTPS atau localhost)
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            state.value.error = 'Akses kamera tidak tersedia. Browser memerlukan koneksi HTTPS untuk mengakses kamera. Gunakan HTTPS atau buka via localhost.'
            state.value.hasPermission = false
            return
        }

        try {
            // Stop any existing stream
            stopCamera()

            const constraints: MediaStreamConstraints = {
                video: {
                    facingMode: { ideal: facing },
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                },
                audio: false
            }

            const mediaStream = await navigator.mediaDevices.getUserMedia(constraints)
            stream.value = mediaStream
            videoEl.srcObject = mediaStream
            videoRef.value = videoEl

            await new Promise<void>((resolve, reject) => {
                videoEl.onloadedmetadata = () => resolve()
                videoEl.onerror = () => reject(new Error('Video load error'))
                setTimeout(() => resolve(), 3000) // Fallback
            })

            await videoEl.play()
            state.value.isReady = true
            state.value.hasPermission = true
            state.value.facingMode = facing
        } catch (err: any) {
            if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                state.value.error = 'Izin kamera ditolak. Harap izinkan akses kamera di pengaturan browser.'
                state.value.hasPermission = false
            } else if (err.name === 'NotFoundError') {
                state.value.error = 'Kamera tidak ditemukan pada perangkat ini.'
            } else if (err.name === 'NotReadableError') {
                state.value.error = 'Kamera sedang digunakan oleh aplikasi lain.'
            } else {
                state.value.error = `Gagal mengakses kamera: ${err.message}`
            }
        }
    }

    function stopCamera() {
        if (stream.value) {
            stream.value.getTracks().forEach(track => track.stop())
            stream.value = null
        }
        state.value.isReady = false
    }

    async function flipCamera() {
        const newFacing = state.value.facingMode === 'environment' ? 'user' : 'environment'
        if (videoRef.value) {
            await startCamera(videoRef.value, newFacing)
        }
    }

    function capturePhoto(videoEl: HTMLVideoElement): string | null {
        try {
            const canvas = document.createElement('canvas')
            const width = videoEl.videoWidth || 640
            const height = videoEl.videoHeight || 480

            canvas.width = width
            canvas.height = height

            const ctx = canvas.getContext('2d')
            if (!ctx) return null

            // Mirror if front camera
            if (state.value.facingMode === 'user') {
                ctx.translate(width, 0)
                ctx.scale(-1, 1)
            }

            ctx.drawImage(videoEl, 0, 0, width, height)
            return canvas.toDataURL('image/jpeg', 0.85)
        } catch {
            return null
        }
    }

    function captureFromVideo(): string | null {
        if (!videoRef.value) return null
        return capturePhoto(videoRef.value)
    }

    onUnmounted(() => {
        stopCamera()
    })

    return {
        state,
        videoRef,
        startCamera,
        stopCamera,
        flipCamera,
        captureFromVideo,
        capturePhoto
    }
}
