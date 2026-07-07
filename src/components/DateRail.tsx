'use client'

import React, { useEffect, useState } from 'react'

// The timestamp rail: as you move through the record, the date under your
// eye is pinned to the edge of the page. Time is the material of this site.
export function DateRail() {
  const [current, setCurrent] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const entries = Array.from(document.querySelectorAll<HTMLElement>('[data-ledger-date]'))
    if (entries.length === 0) return

    const update = () => {
      const anchor = window.innerHeight * 0.35
      let best: HTMLElement | null = null
      for (const el of entries) {
        const r = el.getBoundingClientRect()
        if (r.top <= anchor) best = el
        else break
      }
      if (best) {
        setCurrent(best.dataset.ledgerDate ?? null)
        setVisible(true)
      } else {
        setVisible(false)
      }
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`label pointer-events-none fixed top-1/2 left-3 z-30 hidden origin-left -rotate-90 tabular-nums transition-opacity duration-500 xl:block ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {current}
    </div>
  )
}
