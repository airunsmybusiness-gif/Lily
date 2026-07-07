'use client'

import React from 'react'

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    root.setAttribute('data-theme', next)
    try {
      localStorage.setItem('lily-theme', next)
    } catch {
      /* private mode */
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      title="Toggle theme"
      className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-muted hover:text-ink"
    >
      <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
        <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" />
        <path d="M6 1 A5 5 0 0 1 6 11 Z" fill="currentColor" />
      </svg>
    </button>
  )
}
