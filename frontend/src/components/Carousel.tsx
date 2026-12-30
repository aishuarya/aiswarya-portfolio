import { Children, useEffect, useRef, useState, type ReactNode } from 'react'
import { Arrow } from './Arrow'

type Props = { label: string; className?: string; children: ReactNode }

/**
 * Swipe sideways through anything: pictures, tools or videos. It is a normal scrolling row that
 * snaps, so touch, trackpad and keyboard work, and every slide stays in the HTML.
 */
export function Carousel({ label, className = '', children }: Props) {
  const slides = Children.toArray(children)
  const track = useRef<HTMLUListElement>(null)
  const [state, setState] = useState({ index: 0, start: true, end: slides.length < 2 })

  const measure = () => {
    const row = track.current
    if (!row) return
    const left = row.getBoundingClientRect().left
    const offsets = [...row.children].map((slide) => Math.abs(slide.getBoundingClientRect().left - left))
    const next = {
      index: offsets.indexOf(Math.min(...offsets)),
      start: row.scrollLeft < 4,
      end: row.scrollLeft + row.clientWidth > row.scrollWidth - 4,
    }
    setState((now) => (now.index === next.index && now.start === next.start && now.end === next.end ? now : next))
  }

  useEffect(() => {
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track.current!)
    return () => observer.disconnect()
  }, [slides.length])

  const move = (step: number) => {
    const row = track.current!
    const slide = row.children[Math.min(slides.length - 1, Math.max(0, state.index + step))]
    row.scrollBy({ left: slide.getBoundingClientRect().left - row.getBoundingClientRect().left })
  }

  return (
    <div className={`carousel ${className}`} role="group" aria-label={label}>
      <ul ref={track} onScroll={measure} tabIndex={state.start && state.end ? undefined : 0}>
        {slides.map((slide, i) => <li key={i}>{slide}</li>)}
      </ul>
      {!(state.start && state.end) && (
        <div className="carousel-controls">
          <button type="button" aria-label="Previous" disabled={state.start} onClick={() => move(-1)}><Arrow /></button>
          <span aria-hidden="true">{slides.map((_, i) => <i key={i} className={i === state.index ? 'on' : undefined} />)}</span>
          <button type="button" aria-label="Next" disabled={state.end} onClick={() => move(1)}><Arrow /></button>
        </div>
      )}
    </div>
  )
}
