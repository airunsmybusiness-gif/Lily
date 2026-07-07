import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'

export const Notes: CollectionConfig = {
  slug: 'notes',
  labels: { singular: 'Note', plural: 'Notes' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', '_status'],
    description: 'The Notebook. Thoughts, experiments, lessons — written plainly, kept forever.',
  },
  versions: { drafts: true },
  defaultSort: '-publishedAt',
  access: {
    read: ({ req }) => {
      if (req.user) return true
      return { _status: { equals: 'published' } }
    },
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar' },
    },
    {
      name: 'summary',
      type: 'textarea',
      admin: { description: 'One sentence. Shown in the index and used for previews.' },
    },
    { name: 'body', type: 'richText', required: true },
  ],
}
