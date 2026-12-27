import { useEffect, useRef } from 'react'

const CHARS = '01アイウエオカキクケコサシスセソ{}[]<>/=+-;'
const CELL = 15
const STEP_MS = 90
// Share of its brightness a character loses at each step, and how many steps a trail lasts.
const FADE = 0.14
const TRAIL = 20

// Low opacity keeps the text above the characters at 4.5:1 contrast or better.
const TONES = {
  // Pine sections.
  dark: 'text-[#6fd3bc] opacity-[0.18]',
  // White, grey and near-black sections: pine characters in light mode, mint in dark mode.
  light: 'text-link opacity-[0.14]',
}

// A repeatable pseudo-random number, so every canvas gets the same answer for the same input.
const hash = (a, b, c) => {
  const h = Math.imul(a + 1, 0x27d4eb2d) ^ Math.imul(b + 1, 0x165667b1) ^ Math.imul(c + 1, 0x9e3779b1)
  const mixed = Math.imul(h ^ (h >>> 15), 0x85ebca6b)
  return (mixed ^ (mixed >>> 13)) >>> 0
}

/**
 * Decorative falling characters behind a section. The parent needs `relative isolate`.
 *
 * Each canvas draws its own slice of one rain that covers the whole page. A cell depends only on
 * its column, its row counted from the top of the page and the time, so drops carry on from one
 * section into the next.
 */
export default function CodeRain({ tone = 'dark' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!context || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let width = 0
    let height = 0
    let frame = 0
    let drawnStep = -Infinity
    let drawnTop = 0

    // Draws the cells that a drop passed fewer than `maxAge` steps ago.
    const paint = (step, top, maxAge) => {
      context.fillStyle = getComputedStyle(canvas).color
      for (let column = 0; column * CELL < width; column += 1) {
        // Rows from one drop to the next in this column, and where the drops start.
        const gap = 40 + (hash(column, 0, 1) % 30)
        const start = hash(column, 0, 2) % gap
        for (let row = Math.floor(top / CELL) - 1; row * CELL < top + height; row += 1) {
          const passed = step + start - row
          const age = ((passed % gap) + gap) % gap
          if (age >= maxAge) continue
          context.globalAlpha = (1 - FADE) ** age
          const char = CHARS[hash(column, row, Math.floor(passed / gap)) % CHARS.length]
          context.fillText(char, column * CELL, row * CELL - top)
        }
      }
      context.globalAlpha = 1
    }

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * scale
      canvas.height = height * scale
      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.font = `${CELL}px monospace`
      context.textBaseline = 'top'
      drawnStep = -Infinity // Resizing blanked the canvas.
    }

    const draw = (time) => {
      frame = requestAnimationFrame(draw)
      // All canvases receive the same timestamp in a frame, so they step together.
      const step = Math.floor(time / STEP_MS)
      if (step === drawnStep) return

      const top = canvas.getBoundingClientRect().top + window.scrollY
      if (step === drawnStep + 1 && Math.abs(top - drawnTop) < 1) {
        // Following the last step: fade what is there and add only the new drop heads.
        context.globalCompositeOperation = 'destination-out'
        context.fillStyle = `rgba(0, 0, 0, ${FADE})`
        context.fillRect(0, 0, width, height)
        context.globalCompositeOperation = 'source-over'
        paint(step, top, 1)
      } else {
        // First draw, back on screen, resized or moved: draw the whole trails.
        context.clearRect(0, 0, width, height)
        paint(step, top, TRAIL)
      }
      drawnStep = step
      drawnTop = top
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Animate only while the section is on or near the screen, to save battery on phones.
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame)
        if (entry.isIntersecting) frame = requestAnimationFrame(draw)
      },
      { rootMargin: '200px 0px' },
    )
    visibilityObserver.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`code-rain pointer-events-none absolute inset-0 -z-10 h-full w-full ${TONES[tone]}`}
    />
  )
}
