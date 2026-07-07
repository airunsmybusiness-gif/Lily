import config from '@payload-config'
import { getPayload } from 'payload'

import type { Note, Project, Update } from '@/payload-types'

export const db = () => getPayload({ config })

export async function getSettings() {
  const payload = await db()
  return payload.findGlobal({ slug: 'settings' })
}

export async function getAbout() {
  const payload = await db()
  return payload.findGlobal({ slug: 'about' })
}

export async function getProjects(): Promise<Project[]> {
  const payload = await db()
  const res = await payload.find({
    collection: 'projects',
    sort: 'order',
    limit: 100,
    where: { _status: { equals: 'published' } },
  })
  return res.docs
}

export async function getProject(slug: string): Promise<Project | null> {
  const payload = await db()
  const res = await payload.find({
    collection: 'projects',
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    limit: 1,
  })
  return res.docs[0] ?? null
}

export async function getUpdates(opts?: { limit?: number; projectId?: number }): Promise<Update[]> {
  const payload = await db()
  const res = await payload.find({
    collection: 'updates',
    sort: '-date',
    limit: opts?.limit ?? 200,
    where: opts?.projectId ? { project: { equals: opts.projectId } } : undefined,
  })
  return res.docs
}

export async function getNotes(limit = 100): Promise<Note[]> {
  const payload = await db()
  const res = await payload.find({
    collection: 'notes',
    sort: '-publishedAt',
    limit,
    where: { _status: { equals: 'published' } },
  })
  return res.docs
}

export async function getNote(slug: string): Promise<Note | null> {
  const payload = await db()
  const res = await payload.find({
    collection: 'notes',
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    limit: 1,
  })
  return res.docs[0] ?? null
}

export type Counts = {
  projects: number
  updates: number
  notes: number
  since: string | null
}

// Every number shown on the site is computed from real content. No number here, no claim there.
export async function getCounts(): Promise<Counts> {
  const payload = await db()
  const [projects, updates, notes, first] = await Promise.all([
    payload.count({ collection: 'projects', where: { _status: { equals: 'published' } } }),
    payload.count({ collection: 'updates' }),
    payload.count({ collection: 'notes', where: { _status: { equals: 'published' } } }),
    payload.find({ collection: 'updates', sort: 'date', limit: 1 }),
  ])
  return {
    projects: projects.totalDocs,
    updates: updates.totalDocs,
    notes: notes.totalDocs,
    since: first.docs[0]?.date ?? null,
  }
}
