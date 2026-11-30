'use client'

/**
 * The pricing cards pile up as you scroll: each one slides over the last, which
 * shrinks back a little behind it. `position: sticky` does the stacking; this
 * only measures the cards and writes two numbers to CSS.
 *
 * - Every card is given the tallest one's height, so a card underneath never
 *   pokes out below the one on top.
 * - A card too tall for the screen pins later, once its bottom edge is in view,
 *   so nothing on it goes unread.
 *
 * Without JavaScript, or with reduced motion, it is an ordinary list.
 */
import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/animation/reduced-motion'

/** clears the fixed nav */
const TOP = 88
/** how much of each covered card keeps showing */
const STEP = 14
const BOTTOM = 16

export function PackStack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    const items = Array.from(root.querySelectorAll<HTMLElement>('.r-stack'))
    let raf = 0
    let tops: number[] = []
    let height = 1
    let width = -1

    const paint = () => {
      items.forEach((item, i) => {
        const next = items[i + 1]
        if (!next) return
        // 0 until the next card touches this one, 1 once it is fully covered
        const gap = next.getBoundingClientRect().top - tops[i + 1]
        const cover = Math.min(1, Math.max(0, 1 - gap / height))
        item.style.setProperty('--cover', cover.toFixed(3))
      })
    }
    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(paint)
    }
    const measure = () => {
      delete root.dataset.stacked
      root.style.removeProperty('--pack-h')
      height = Math.max(1, ...items.map((el) => el.offsetHeight))
      const spare = window.innerHeight - height - BOTTOM - STEP * (items.length - 1)
      const base = Math.min(TOP, spare)
      tops = items.map((_, i) => base + i * STEP)
      items.forEach((el, i) => el.style.setProperty('--top', `${tops[i]}px`))
      root.style.setProperty('--pack-h', `${height}px`)
      root.dataset.stacked = ''
      paint()
    }
    const onResize = () => {
      // a phone's toolbar sliding away resizes the window; re-measuring then would jump
      const coarse = window.matchMedia('(pointer: coarse)').matches
      if (coarse && window.innerWidth === width) return
      width = window.innerWidth
      measure()
    }

    onResize()
    // the cards' heights change once the web fonts arrive
    let live = true
    document.fonts?.ready.then(() => {
      if (live) measure()
    })
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      live = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', schedule)
      delete root.dataset.stacked
      root.style.removeProperty('--pack-h')
    }
  }, [])

  return (
    <div ref={ref} className="r-packs">
      {children}
    </div>
  )
}
