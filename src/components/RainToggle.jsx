import { useEffect, useState } from 'react'

const STORAGE_KEY = 'code-rain'

/** Lets a visitor stop the moving background (WCAG 2.2.2). The choice is remembered. */
export default function RainToggle() {
  // null until mounted, and under reduced motion: in both cases nothing moves, so there is no button.
  const [running, setRunning] = useState(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stored = null
    try {
      stored = window.localStorage.getItem(STORAGE_KEY)
    } catch {
      // Storage can be blocked. The button still works for this visit.
    }
    setRunning(stored !== 'off')
  }, [])

  useEffect(() => {
    if (running === null) return
    // Hidden canvases also stop drawing, because they no longer intersect the screen.
    document.documentElement.classList.toggle('rain-off', !running)
    try {
      window.localStorage.setItem(STORAGE_KEY, running ? 'on' : 'off')
    } catch {
      // Same as above.
    }
  }, [running])

  if (running === null) return null

  return (
    <button
      type="button"
      onClick={() => setRunning(!running)}
      className="control"
    >
      <span className="glitch">{running ? 'Stop animation' : 'Start animation'}</span>
    </button>
  )
}
