'use client'
import { Children, useEffect, useRef, useState } from 'react'

/**
 * Cross-fading slider that runs by itself. Choosing a slide (dot or swipe) stops it there. It also waits while
 * someone is using the keyboard inside it, and stays still for visitors who ask for reduced motion.
 */
export function Slider({ auto, seconds, children }: { auto: boolean; seconds: number; children: React.ReactNode }) {
  const slides = Children.toArray(children)
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(auto)
  const [held, setHeld] = useState(false)
  const swipeX = useRef(0)
  const choose = (i: number) => { setPlaying(false); setIndex((i + count) % count) }

  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false) }, [])
  useEffect(() => {
    if (!playing || held || count < 2) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), seconds * 1000)
    return () => clearInterval(timer)
  }, [playing, held, count, seconds])

  return (
    <section className="slider" aria-roledescription="carousel" aria-label="Highlights"
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)} onBlur={() => setHeld(false)}
      onTouchStart={(e) => { swipeX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - swipeX.current
        if (count > 1 && Math.abs(moved) > 50) choose(index + (moved < 0 ? 1 : -1))
      }}>
      {slides.map((slide, i) => (
        <div key={i} className={i === index ? 'slide on' : 'slide'} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`} inert={i !== index}>{slide}</div>
      ))}
      {count > 1 && (
        <div className="wrap"><div className="dots">
          {slides.map((_, i) => <button key={i} className="dot" aria-label={`Slide ${i + 1}`} aria-current={i === index || undefined} onClick={() => choose(i)} />)}
        </div></div>
      )}
    </section>
  )
}
