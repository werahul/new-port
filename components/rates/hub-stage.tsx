'use client'

/**
 * The cover's stage: a one-question estimator. Choosing what you are building
 * recolours the whole cover, rolls the price to that starting figure and
 * writes the WhatsApp message. Native radio buttons, so arrow keys work and
 * the first option is priced in the server's HTML.
 *
 * The portrait, the words and the links are server-rendered and passed in.
 */
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/animation/reduced-motion'

export interface PickOption {
  id: string
  label: string
  amount: number
  /** what the price belongs to on the card below */
  source: string
  tone: string
  whatsapp: string
}

const ROLL_MS = 700

/** The figure on screen, easing from the last price to the next. */
function useRolling(target: number) {
  const [shown, setShown] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const from = current.current
    if (from === target) return
    const settle = (v: number) => {
      current.current = v
      setShown(v)
    }
    if (prefersReducedMotion()) return settle(target)

    let raf = 0
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ROLL_MS)
      const eased = 1 - Math.pow(1 - t, 4)
      // whole hundreds while it moves, so the digits read as prices throughout
      settle(t === 1 ? target : Math.round((from + (target - from) * eased) / 100) * 100)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target])

  return shown
}

interface HubStageProps {
  options: PickOption[]
  intro: React.ReactNode
  portrait: React.ReactNode
  links: React.ReactNode
}

export function HubStage({ options, intro, portrait, links }: HubStageProps) {
  const [index, setIndex] = useState(0)
  const root = useRef<HTMLElement>(null)
  const picked = options[index]
  const shown = useRolling(picked.amount)

  // the portrait leans a little towards the pointer
  useEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect()
        el.style.setProperty('--px', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
        el.style.setProperty('--py', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
      })
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <section ref={root} className="r-hub" data-tone={picked.tone} aria-labelledby="rates-title">
      <div className="l-wrap r-hub-grid">
        <div className="r-hub-left">
          <div className="r-hub-intro">{intro}</div>

          <div className="r-pick">
            <fieldset>
              <legend className="r-pick-q">What are you building?</legend>
              <div className="r-chips">
                {options.map((o, i) => (
                  <label key={o.id} className="r-chip">
                    <input
                      type="radio"
                      name="build"
                      className="l-sr"
                      value={o.id}
                      checked={i === index}
                      onChange={() => setIndex(i)}
                    />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="r-quote">
              <p className="r-quote-price" aria-hidden="true">
                <span className="l-inr">₹</span>
                {shown.toLocaleString('en-IN')}+
              </p>
              <div className="r-quote-end">
                <p className="r-quote-source" aria-hidden="true">
                  {picked.source}
                </p>
                <p className="l-sr" role="status">
                  {picked.label}: starting at ₹{picked.amount.toLocaleString('en-IN')}. {picked.source}.
                </p>
                <a href={picked.whatsapp} target="_blank" rel="noopener noreferrer" className="l-btn l-btn-solid">
                  Start this project
                  <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2.25} />
                  <span className="l-sr"> on WhatsApp (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* the arch holds the whole link stack; on phones its two halves separate */}
        <div className="r-hub-right">
          <div className="r-portrait">{portrait}</div>
          <div className="r-links">{links}</div>
        </div>
      </div>
    </section>
  )
}
