import { useEffect, useRef } from 'react'

const CHARS = '01アイウエオカキクケコサシスセソ{}[]<>/=+-;'
const FONT_SIZE = 15
const FRAME_MS = 90

// Low opacity keeps the text above the characters at 4.5:1 contrast or better.
const TONES = {
  // Pine sections.
  dark: 'text-[#6fd3bc] opacity-[0.18]',
  // White, grey and near-black sections: pine characters in light mode, mint in dark mode.
  light: 'text-link opacity-[0.14]',
}

/** Decorative falling characters behind a section. The parent needs `relative isolate`. */
export default function CodeRain({ tone = 'dark' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!context || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let width = 0
    let height = 0
    let drops = []
    let frame = 0
    let lastDraw = 0

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * scale
      canvas.height = height * scale
      context.setTransform(scale, 0, 0, scale, 0, 0)
      const rows = height / FONT_SIZE
      drops = Array.from({ length: Math.ceil(width / FONT_SIZE) }, (_, i) => drops[i] ?? Math.floor(Math.random() * rows))
    }

    const draw = (time) => {
      frame = requestAnimationFrame(draw)
      if (time - lastDraw < FRAME_MS) return
      lastDraw = time

      // Fade earlier characters toward transparent so the section color stays unchanged.
      context.globalCompositeOperation = 'destination-out'
      context.fillStyle = 'rgba(0, 0, 0, 0.14)'
      context.fillRect(0, 0, width, height)

      context.globalCompositeOperation = 'source-over'
      context.fillStyle = getComputedStyle(canvas).color
      context.font = `${FONT_SIZE}px monospace`
      drops.forEach((row, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        context.fillText(char, i * FONT_SIZE, row * FONT_SIZE)
        drops[i] = row * FONT_SIZE > height && Math.random() > 0.97 ? 0 : row + 1
      })
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Animate only while the section is on screen, to save battery on phones.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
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
