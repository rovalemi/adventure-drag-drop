import { ref } from 'vue'

const isMuted = ref(false)

const audioCache = {}

export function useAudio() {
  const createAudio = (dataUrl, volume = 0.3) => {
    try {
      const audio = new Audio(dataUrl)
      audio.volume = volume
      return audio
    } catch (error) {
      console.error('Error al crear audio:', error)
      return null
    }
  }

  const initSounds = () => {
    try {
      audioCache.drop = createAudio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=', 0.3)
    } catch (error) {
      console.error('Error al inicializar sonidos:', error)
    }
  }

  const playBeep = (frequency = 440, duration = 0.1, volume = 0.3) => {
    if (isMuted.value) return

    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.value = frequency
      oscillator.type = 'sine'

      gainNode.gain.setValueAtTime(volume, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + duration)
    } catch (error) {
      console.error('Error al reproducir beep:', error)
    }
  }

  const playSound = (soundName) => {
    if (isMuted.value) return

    try {
      switch (soundName) {
        case 'drop':
          playBeep(523.25, 0.1, 0.2)
          setTimeout(() => playBeep(392, 0.1, 0.15), 60)
          break

        case 'clear':
          playBeep(440, 0.08, 0.2)
          setTimeout(() => playBeep(330, 0.08, 0.15), 40)
          setTimeout(() => playBeep(220, 0.08, 0.1), 80)
          break

        case 'error':
          playBeep(200, 0.15, 0.25)
          setTimeout(() => playBeep(180, 0.15, 0.25), 80)
          break

        case 'success':
          playBeep(523.25, 0.1, 0.2)
          setTimeout(() => playBeep(659.25, 0.1, 0.2), 100)
          setTimeout(() => playBeep(783.99, 0.2, 0.25), 200)
          break

        case 'click':
          playBeep(800, 0.05, 0.15)
          break

        default:
          console.warn(`Sonido desconocido: ${soundName}`)
          break
      }
    } catch (error) {
      console.error(`Error al reproducir sonido ${soundName}:`, error)
    }
  }

  const toggleMute = () => {
    isMuted.value = !isMuted.value
  }

  const stopAll = () => {}

  return {
    initSounds,
    playSound,
    toggleMute,
    stopAll,
    isMuted
  }
}
