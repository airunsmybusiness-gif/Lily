import 'dotenv/config'
import crypto from 'crypto'
import { getPayload } from 'payload'

import config from '../payload.config'
import { rt } from './richText'

const PROJECTS = [
  {
    title: 'DeepForge',
    slug: 'deepforge',
    oneLiner: 'A persistent AI coding environment.',
    order: 1,
    problem: rt(
      'AI coding sessions forget everything the moment they end. Context, decisions and half-finished work evaporate, and every new session starts from zero.',
      'DeepForge exists to make the environment itself persistent — so the work, and everything learned while doing it, survives between sessions.',
    ),
  },
  {
    title: 'Invoice Scanner',
    slug: 'invoice-scanner',
    oneLiner: 'AI document intelligence for invoices.',
    order: 2,
    problem: rt(
      'Invoices arrive as PDFs, photos and scans, and someone still has to read each one and retype what it says.',
      'Invoice Scanner reads them instead — extracting the fields that matter so the data goes where it needs to go without the manual pass.',
    ),
  },
  {
    title: 'TicketDrop',
    slug: 'ticketdrop',
    oneLiner: 'Field ticket management.',
    order: 3,
    problem: rt(
      'Field tickets live on paper, in truck cabs and in photo rolls. By the time they reach the office they are late, incomplete or lost — and billing waits on all of them.',
      'TicketDrop moves the ticket from the field to the system the moment the work happens.',
    ),
  },
  {
    title: 'RigBooks',
    slug: 'rigbooks',
    oneLiner: 'A business operations platform.',
    order: 4,
    problem: rt(
      'Small operations run on a patchwork of spreadsheets, texts and memory. Nothing talks to anything, and the owner is the only integration layer.',
      'RigBooks pulls the operating picture of the business into one place.',
    ),
  },
  {
    title: 'FieldCostPro',
    slug: 'fieldcostpro',
    oneLiner: 'Field cost management.',
    order: 5,
    problem: rt(
      'Costs get committed in the field but counted in the office, weeks later. By then the job is over and the margin is whatever it turned out to be.',
      'FieldCostPro tracks cost where it is incurred, while there is still time to act on it.',
    ),
  },
  {
    title: 'Pipeline Tracker',
    slug: 'pipeline-tracker',
    oneLiner: 'A pipeline workflow platform.',
    order: 6,
    problem: rt(
      'Pipeline work is a long chain of steps owned by different people, tracked in different tools, with no shared view of where anything stands.',
      'Pipeline Tracker gives the whole chain one source of truth for status, ownership and what happens next.',
    ),
  },
  {
    title: 'YT Automation',
    slug: 'yt-automation',
    oneLiner: 'An autonomous YouTube production system.',
    order: 7,
    problem: rt(
      'A YouTube channel is a production line — research, script, voice, edit, thumbnail, publish — and every step normally needs a person.',
      'This system runs the line itself, end to end, as an experiment in how far one person’s output can stretch.',
    ),
  },
]

async function seed() {
  const payload = await getPayload({ config })

  const existing = await payload.count({ collection: 'projects' })
  if (existing.totalDocs > 0) {
    console.log('Content already present — nothing to do.')
    process.exit(0)
  }

  // Admin user
  const users = await payload.count({ collection: 'users' })
  let credentials: string | null = null
  if (users.totalDocs === 0) {
    const email = process.env.SEED_ADMIN_EMAIL || 'lilibethsejera@gmail.com'
    const password = process.env.SEED_ADMIN_PASSWORD || crypto.randomBytes(9).toString('base64url')
    await payload.create({ collection: 'users', data: { email, password } })
    credentials = `${email} / ${password}`
  }

  await payload.updateGlobal({
    slug: 'settings',
    data: {
      siteName: 'Lily',
      tagline: 'One Person. Infinite Leverage.',
      metaDescription:
        'A living record of products, experiments and writing — built by one person, documented while it happens.',
    },
  })

  await payload.updateGlobal({
    slug: 'about',
    data: {
      body: rt(
        'I’m Lily.',
        'A while ago I noticed something that changed how I spend my time: with AI as leverage, one ordinary person can now build things that used to require a team. Not talk about building them. Build them.',
        'So instead of waiting for permission, credentials or the right moment, I started. This site is the record of that decision — the products, the experiments, the notes, kept while it happens rather than polished after the fact.',
        'I’m not an agency, a startup or a brand. I’m one person with curiosity, stubbornness and very good tools. Everything you see here was built with my own hands and whatever leverage I could find.',
        'If any of it makes you think “maybe I could do that too” — that’s the point.',
      ),
      now: 'Building the products on the Work page, and this site itself.',
    },
  })

  const now = new Date()
  const iso = (offsetMinutes: number) => new Date(now.getTime() + offsetMinutes * 60000).toISOString()

  for (const [i, p] of PROJECTS.entries()) {
    const project = await payload.create({
      collection: 'projects',
      draft: false,
      data: {
        title: p.title,
        slug: p.slug,
        oneLiner: p.oneLiner,
        order: p.order,
        status: 'building',
        problem: p.problem,
        _status: 'published',
      },
    })
    await payload.create({
      collection: 'updates',
      data: {
        title: `${p.title} added to the record`,
        kind: 'note',
        date: iso(i),
        project: project.id,
        detail: p.oneLiner,
      },
    })
  }

  await payload.create({
    collection: 'updates',
    data: {
      title: 'The record opens',
      kind: 'milestone',
      date: iso(PROJECTS.length),
      detail:
        'This site goes live: seven products logged, a notebook opened, and everything from here on gets written down as it happens.',
    },
  })

  await payload.create({
    collection: 'notes',
    draft: false,
    data: {
      title: 'Why this site exists',
      slug: 'why-this-site-exists',
      publishedAt: now.toISOString(),
      summary: 'A record kept while the work happens — not a highlight reel written after it.',
      _status: 'published',
      body: rt(
        'Most websites about work are written backwards. The work finishes, the story gets cleaned up, and what you read is the highlight reel.',
        'This one runs forwards. Products appear here while they are half-built. Progress is logged when it happens, including the slow weeks. Lessons get written down while they still sting.',
        'I’m doing it this way for a simple reason: the interesting part of building alone with AI as leverage is not the finished product. It’s the fact that one person can get there at all. You can only see that in the middle of the process, not at the end.',
        'So this is the middle of the process. Look around.',
      ),
    },
  })

  console.log('Seed complete.')
  if (credentials) {
    console.log('\nAdmin account created — change this password after first login:')
    console.log(`  ${credentials}\n`)
  }
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
