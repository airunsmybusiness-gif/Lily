import type { MetadataRoute } from 'next'

import { getNotes, getProjects } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const [projects, notes] = await Promise.all([getProjects(), getNotes()])

  return [
    { url: base },
    { url: `${base}/work` },
    { url: `${base}/ledger` },
    { url: `${base}/notebook` },
    { url: `${base}/about` },
    { url: `${base}/colophon` },
    ...projects.map((p) => ({
      url: `${base}/work/${p.slug}`,
      lastModified: new Date(p.updatedAt),
    })),
    ...notes.map((n) => ({
      url: `${base}/notebook/${n.slug}`,
      lastModified: new Date(n.updatedAt),
    })),
  ]
}
