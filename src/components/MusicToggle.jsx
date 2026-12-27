import { useEffect, useRef, useState } from 'react'

const TRACK = '/music.mp3'

// Drum hits measured from public/music.mp3, as [seconds into the pattern, strength from 0 to 1].
// The pattern repeats every 5 seconds for the whole track. Measure again if the track changes.
const PATTERN_SECONDS = 5
const DRUM_HITS = [
  [0.18, 0.6], [0.35, 0.35], [0.82, 0.9], [1.27, 0.55], [1.44, 0.6], [2.06, 1],
  [2.52, 0.5], [2.69, 0.65], [3.32, 0.8], [3.78, 0.5], [3.94, 0.45], [4.58, 0.95],
]
// Jumps start slightly early, so they do not trail the sound.
const LEAD_SECONDS = 0.03

const labels = {
  idle: 'Play music',
  loading: 'Loading music',
  playing: 'Pause music',
  failed: 'Retry music',
}

// How many hits of the current pattern have been reached at this point in the track.
const countHits = (seconds) =>
  DRUM_HITS.filter(([at]) => at <= (seconds + LEAD_SECONDS) % PATTERN_SECONDS).length

const jump = (element, strength) =>
  element.animate(
    [
      { transform: 'none' },
      { transform: `translateY(${-8 * strength}px) scale(${1 + 0.08 * strength})`, offset: 0.25 },
      { transform: 'none' },
    ],
    { duration: 170, easing: 'ease-out' },
  )

/** Background music that starts only when a visitor presses the button. */
export default function MusicToggle() {
  // null until mounted: without JavaScript there is nothing to press.
  const [status, setStatus] = useState(null)
  const audioRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    setStatus('idle')
    return () => audioRef.current?.pause()
  }, [])

  // While the music plays, the button jumps on each drum hit.
  useEffect(() => {
    if (status !== 'playing' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let previous = countHits(audioRef.current.currentTime)
    let frame = 0
    const follow = () => {
      frame = requestAnimationFrame(follow)
      const count = countHits(audioRef.current.currentTime)
      if (count > 0 && count !== previous) jump(buttonRef.current, DRUM_HITS[count - 1][1])
      previous = count
    }
    frame = requestAnimationFrame(follow)
    return () => cancelAnimationFrame(frame)
  }, [status])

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
    <button ref={buttonRef} type="button" onClick={toggle} className="control">
      {labels[status]}
    </button>
  )
}
