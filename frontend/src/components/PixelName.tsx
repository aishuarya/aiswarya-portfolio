import { useEffect, useRef } from 'react'
import { letterDots } from '../data/letterDots'
import { profile } from '../data/profile'

type Dot = { x: number; y: number; at: number; parks: boolean }

/** Visits every dot of a letter, always stepping to the nearest one left. */
function route(code: string) {
  const left = code.match(/../g)!.map((pair) => ({ col: +pair[0], row: +pair[1] }))
  left.sort((a, b) => a.col - b.col || b.row - a.row)
  const path = [left.shift()!]
  while (left.length) {
    const now = path[path.length - 1]
    const far = (dot: { col: number; row: number }) => (dot.col - now.col) ** 2 + (dot.row - now.row) ** 2
    const next = left.reduce((best, dot) => (far(dot) < far(best) ? dot : best))
    left.splice(left.indexOf(next), 1)
    path.push(next)
  }
  return path
}

const FADE = 900 // how long a dot stays green, in milliseconds

/**
 * The name, with a green pixel that runs through its dots. The canvas only draws over the real text,
 * which stays readable the whole time. It runs on load, when the name scrolls back into view, and on hover or tap.
 */
export function PixelName() {
  const heading = useRef<HTMLHeadingElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const play = useRef(() => {})

  useEffect(() => {
    const h1 = heading.current!
    const layer = canvas.current!
    const pen = layer.getContext('2d')
    if (!pen) return
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const together = profile.nameEffect === 'each'
    const step = together ? 85 : 26
    let dots: Dot[] = []
    let size = 0
    let frame = 0
    let started = 0

    /** Finds the dots on screen from where the browser placed each letter. */
    const place = () => {
      const box = layer.getBoundingClientRect()
      const scale = Math.min(devicePixelRatio, 2)
      layer.width = box.width * scale
      layer.height = box.height * scale
      pen.scale(scale, scale)
      pen.fillStyle = getComputedStyle(h1).getPropertyValue('--mint')
      size = parseFloat(getComputedStyle(h1).fontSize)
      const text = h1.firstChild!
      const range = document.createRange()
      dots = []
      let order = 0
      const letters = [...profile.name].flatMap((letter, i) => {
        if (!letterDots[letter]) return []
        range.setStart(text, i)
        range.setEnd(text, i + 1)
        return [{ path: route(letterDots[letter]), box: range.getBoundingClientRect() }]
      })
      letters.forEach((letter, i) => {
        if (together) order = i
        letter.path.forEach((dot, j) => dots.push({
          x: letter.box.left - box.left + (dot.col * 0.1 + 0.05) * size,
          y: letter.box.top - box.top + (dot.row * 0.1 + 0.3) * size,
          at: order++ * step,
          parks: j === letter.path.length - 1 && (together || i === letters.length - 1),
        }))
      })
    }

    const draw = (time: number) => {
      pen.clearRect(0, 0, layer.width, layer.height)
      let moving = false
      for (const dot of dots) {
        const age = time - dot.at
        if (age < 0) { moving = true; continue }
        const strength = dot.parks ? 1 : 1 - age / FADE
        if (strength <= 0) continue
        if (!dot.parks) moving = true
        pen.globalAlpha = strength
        pen.beginPath()
        pen.arc(dot.x, dot.y, size * (age < step ? 0.058 : 0.047), 0, 7)
        pen.fill()
      }
      return moving
    }
    const tick = (now: number) => { frame = draw(now - started) ? requestAnimationFrame(tick) : 0 }
    play.current = () => {
      if (frame || still.matches || !dots.length) return
      started = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const resize = new ResizeObserver(() => { place(); if (!frame) draw(Infinity) })
    const seen = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) play.current() }, { threshold: 0.4 })
    let gone = false
    document.fonts.load("900 100px 'Doto Variable'").then(() => {
      if (gone) return
      place()
      draw(Infinity)
      resize.observe(h1)
      seen.observe(h1)
    })
    return () => { gone = true; cancelAnimationFrame(frame); resize.disconnect(); seen.disconnect() }
  }, [])

  return (
    <h1 ref={heading} onPointerEnter={() => play.current()} onClick={() => play.current()}>
      {profile.name}<canvas ref={canvas} aria-hidden="true" />
    </h1>
  )
}
