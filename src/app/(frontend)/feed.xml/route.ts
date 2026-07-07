import { getNotes, getSettings, getUpdates } from '@/lib/queries'

export const dynamic = 'force-dynamic'

const esc = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export async function GET() {
  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const [settings, notes, updates] = await Promise.all([
    getSettings().catch(() => null),
    getNotes(20),
    getUpdates({ limit: 20 }),
  ])

  const items = [
    ...notes.map((n) => ({
      title: n.title,
      link: `${base}/notebook/${n.slug}`,
      date: new Date(n.publishedAt),
      description: n.summary || '',
    })),
    ...updates.map((u) => ({
      title: u.title,
      link: `${base}/ledger`,
      date: new Date(u.date),
      description: u.detail || '',
    })),
  ]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 30)

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(settings?.siteName ?? 'Lily')}</title>
    <link>${base}</link>
    <description>${esc(settings?.tagline ?? 'One Person. Infinite Leverage.')}</description>
    ${items
      .map(
        (i) => `<item>
      <title>${esc(i.title)}</title>
      <link>${i.link}</link>
      <pubDate>${i.date.toUTCString()}</pubDate>
      ${i.description ? `<description>${esc(i.description)}</description>` : ''}
    </item>`,
      )
      .join('\n    ')}
  </channel>
</rss>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
