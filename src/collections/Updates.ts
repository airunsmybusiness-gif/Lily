import type { CollectionConfig } from 'payload'

export const Updates: CollectionConfig = {
  slug: 'updates',
  labels: { singular: 'Update', plural: 'Updates' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'project', 'kind', 'date'],
    description:
      'The Ledger. One entry per real event — a milestone reached, a lesson, a launch. These power the home stream, the Ledger page and each project timeline.',
  },
  defaultSort: '-date',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'date',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'project',
      type: 'relationship',
      relationTo: 'projects',
      admin: { position: 'sidebar', description: 'Leave empty for site-wide or studio entries.' },
    },
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'progress',
      options: [
        { label: 'Milestone', value: 'milestone' },
        { label: 'Progress', value: 'progress' },
        { label: 'Launch', value: 'launch' },
        { label: 'Note', value: 'note' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'detail',
      type: 'textarea',
      admin: { description: 'One or two sentences of context. Shown when a visitor leans in.' },
    },
  ],
}
