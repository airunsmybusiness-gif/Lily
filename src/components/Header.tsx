import Link from 'next/link'
import React from 'react'

import { Nav } from './Nav'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-sm">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          className="font-serif text-xl italic tracking-tight"
          style={{ fontVariationSettings: "'SOFT' 100" }}
        >
          Lily
        </Link>
        <div className="flex items-center gap-5">
          <Nav />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
