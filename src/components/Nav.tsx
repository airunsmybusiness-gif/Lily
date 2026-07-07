'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const ITEMS = [
  { href: '/work', label: 'Work' },
  { href: '/ledger', label: 'Ledger' },
  { href: '/notebook', label: 'Notebook' },
  { href: '/about', label: 'About' },
]

export function Nav() {
  const pathname = usePathname()
  return (
    <nav className="flex items-center gap-4 md:gap-6">
      {ITEMS.map((item) => {
        const active = pathname === item.href || pathname.startsWith(item.href + '/')
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`label transition-colors hover:text-ink ${active ? 'text-ink' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
