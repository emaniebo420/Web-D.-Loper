import { useEffect, useRef, useState } from 'react'

const TRACK = '/music.mp3'

const labels = {
  idle: 'Play music',
  loading: 'Loading music',
  playing: 'Pause music',
  failed: 'Retry music',
}

/** Background music that starts only when a visitor presses the button. */
export default function MusicToggle() {
  // null until mounted: without JavaScript there is nothing to press.
  const [status, setStatus] = useState(null)
  const audioRef = useRef(null)

  useEffect(() => {
    setStatus('idle')
    return () => audioRef.current?.pause()
  }, [])

  // Created on the first press, so the file is not downloaded by visitors who never ask for it.
  const createAudio = () => {
    const audio = new Audio(TRACK)
    audio.loop = true
    // These keep the label right when playback changes elsewhere, such as lock screen controls.
    audio.addEventListener('playing', () => setStatus('playing'))
    audio.addEventListener('pause', () => setStatus('idle'))
    audio.addEventListener('error', () => setStatus('failed'))
    return audio
  }

  const toggle = async () => {
    const audio = (audioRef.current ??= createAudio())

    if (status === 'playing' || status === 'loading') {
      audio.pause()
      setStatus('idle')
      return
    }

    // A failed element stays failed until it is loaded again.
    if (audio.error) audio.load()
    setStatus('loading')

    try {
      await audio.play()
    } catch (error) {
      // AbortError means the visitor pressed pause before the file arrived.
      if (error.name === 'AbortError') return
      console.warn('music: playback failed', { track: TRACK, reason: error.name })
      setStatus('failed')
    }
  }

  if (status === null) return null

  return (
    <button type="button" onClick={toggle} className="control">
      {labels[status]}
    </button>
  )
}
