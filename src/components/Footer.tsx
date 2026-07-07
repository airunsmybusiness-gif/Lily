import Link from 'next/link'
import React from 'react'

import { getSettings } from '@/lib/queries'

export async function Footer() {
  const settings = await getSettings().catch(() => null)
  const links = settings?.links ?? []
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-5xl px-6 py-12 md:px-8">
        <p
          className="font-serif text-2xl italic leading-snug"
          style={{ fontVariationSettings: "'SOFT' 100" }}
        >
          One Person.
          <br />
          Infinite Leverage.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          {settings?.email ? (
            <a className="label transition-colors hover:text-ink" href={`mailto:${settings.email}`}>
              Email
            </a>
          ) : null}
          {links.map((l) => (
            <a
              key={l.id ?? l.url}
              className="label transition-colors hover:text-ink"
              href={l.url}
              rel="noreferrer noopener"
              target="_blank"
            >
              {l.label}
            </a>
          ))}
          <a className="label transition-colors hover:text-ink" href="/feed.xml">
            RSS
          </a>
          <Link className="label transition-colors hover:text-ink" href="/colophon">
            Colophon
          </Link>
        </div>
        <p className="label mt-8">© {new Date().getFullYear()} Lily</p>
      </div>
    </footer>
  )
}
