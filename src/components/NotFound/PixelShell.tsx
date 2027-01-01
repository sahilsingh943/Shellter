import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { shellChambers } from '../About/shellChambers'

interface Pixel {
  homeX: number
  homeY: number
  x: number
  y: number
  speedX: number
  speedY: number
  color: string
}

const ink = '#090b0c'
const shellColors = ['#e2562b', '#b93a14'] as const
/** Middle and size of the drawing in shellChambers. */
const shellBox = { x: 49, y: -23, size: 364 }
const reach = 70
const stepLength = 1000 / 60

/** Draws 404 small, one point for every pixel on screen, with the shell as the zero. */
function layOut(width: number, height: number, cell: number): Pixel[] {
  const columns = Math.floor(width / cell)
  const rows = Math.floor(height / cell)
  const context = Object.assign(document.createElement('canvas'), { width: columns, height: rows }).getContext('2d', { willReadFrequently: true })
  if (!context) return []

  const digit = Math.min(rows * 0.68, columns * 0.3)
  const middle = { x: columns / 2, y: rows / 2 }
  context.font = `700 ${digit / 0.727}px "Inter Variable", sans-serif`
  context.textAlign = 'center'
  context.fillStyle = ink
  for (const side of [-1, 1]) context.fillText('4', middle.x + side * digit * 1.06, middle.y + digit / 2)

  const scale = digit * 1.12 / shellBox.size
  context.translate(middle.x, middle.y)
  context.scale(scale, scale)
  context.translate(-shellBox.x, -shellBox.y)
  context.lineWidth = 1.1 / scale
  shellChambers.forEach((chamber, index) => {
    const path = new Path2D(chamber)
    context.fillStyle = shellColors[index % 2]
    context.fill(path)
    context.globalCompositeOperation = 'destination-out'
    // The smallest chambers are finer than one pixel; walls would erase them.
    if (index > 12) context.stroke(path)
    context.globalCompositeOperation = 'source-over'
  })

  const { data } = context.getImageData(0, 0, columns, rows)
  const left = (width - columns * cell) / 2
  const pixels: Pixel[] = []
  for (let index = 0; index < columns * rows; index++) {
    const [red, green, blue, alpha] = data.subarray(index * 4, index * 4 + 4)
    if (alpha < 130) continue
    const homeX = left + (index % columns) * cell
    const homeY = Math.floor(index / columns) * cell
    pixels.push({ homeX, homeY, x: homeX, y: homeY, speedX: 0, speedY: 0, color: `rgb(${red} ${green} ${blue})` })
  }
  return pixels
}

/** 404 in pixels that flee the pointer and find their way back. The idea is Dithered 404: https://21st.dev/@radiumcoders/components/dithered-404; own code. */
export function PixelShell() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    let pixels: Pixel[] = []
    let cell = 4
    let frame = 0
    let last = 0
    let pointer: { x: number, y: number } | null = null
    let entered = false
    let stopped = false

    function draw() {
      if (!canvas || !context) return
      context.clearRect(0, 0, canvas.width, canvas.height)
      for (const { x, y, color } of pixels) {
        context.fillStyle = color
        context.fillRect(x, y, cell - 1, cell - 1)
      }
    }

    function advance() {
      let moving = false
      for (const pixel of pixels) {
        if (pointer) {
          const awayX = pixel.x - pointer.x
          const awayY = pixel.y - pointer.y
          const gap = Math.hypot(awayX, awayY) || 1
          if (gap < reach) {
            const push = (1 - gap / reach) * 3.2
            pixel.speedX += awayX / gap * push
            pixel.speedY += awayY / gap * push
          }
        }
        pixel.speedX = (pixel.speedX + (pixel.homeX - pixel.x) * 0.035) * 0.86
        pixel.speedY = (pixel.speedY + (pixel.homeY - pixel.y) * 0.035) * 0.86
        pixel.x += pixel.speedX
        pixel.y += pixel.speedY
        if (Math.abs(pixel.speedX) + Math.abs(pixel.speedY) > 0.02) moving = true
      }
      return moving
    }

    // Steps of fixed length, so a 120 Hz screen does not run it twice as fast.
    function step(now: number) {
      const steps = Math.min(4, Math.floor((now - last) / stepLength))
      let moving = true
      for (let index = 0; index < steps; index++) moving = advance()
      if (steps) {
        last = steps === 4 ? now : last + steps * stepLength
        // Stopping a fraction short of home would leave uneven gaps.
        if (!moving && !pointer) for (const pixel of pixels) Object.assign(pixel, { x: pixel.homeX, y: pixel.homeY })
        draw()
      }
      frame = moving ? requestAnimationFrame(step) : 0
    }

    function wake() {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(step)
    }

    function resize() {
      if (!canvas || !context || stopped) return
      const { width, height } = canvas.getBoundingClientRect()
      const density = window.devicePixelRatio || 1
      canvas.width = width * density
      canvas.height = height * density
      context.scale(density, density)
      cell = width < 640 ? 3 : 5
      pixels = layOut(width, height, cell)
      if (!entered && !reducedMotion) {
        for (const pixel of pixels) {
          pixel.x += (Math.random() - 0.5) * width * 0.5
          pixel.y += (Math.random() - 0.5) * height
        }
        wake()
      }
      entered = true
      draw()
    }

    function move(event: PointerEvent) {
      if (!canvas) return
      const box = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top }
      wake()
    }

    function leave() {
      pointer = null
    }

    const observer = new ResizeObserver(resize)
    // The digits are drawn once, so the font has to be there first.
    document.fonts.load('700 100px "Inter Variable"', '4').catch(() => []).then(() => { if (!stopped) observer.observe(canvas) })
    if (!reducedMotion) {
      canvas.addEventListener('pointermove', move)
      canvas.addEventListener('pointerdown', move)
      canvas.addEventListener('pointerleave', leave)
      canvas.addEventListener('pointercancel', leave)
    }
    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerdown', move)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointercancel', leave)
    }
  }, [reducedMotion])

  return <canvas ref={ref} className="not-found-pixels" aria-hidden="true" />
}
