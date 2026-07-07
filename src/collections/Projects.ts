import type { CollectionConfig } from 'payload'

import { slugField } from '../fields/slug'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'progress', 'updatedAt'],
    description:
      'Every product lives here. A project only needs a title, a one-line purpose and a status to publish — depth can grow as the work does.',
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) => {
      if (req.user) return true
      return { _status: { equals: 'published' } }
    },
  },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    {
      name: 'oneLiner',
      type: 'text',
      required: true,
      label: 'One-line purpose',
      admin: { description: 'What it is, in one plain sentence. e.g. "Persistent AI coding environment."' },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'building',
      options: [
        { label: 'Live', value: 'live' },
        { label: 'In development', value: 'building' },
        { label: 'Experiment', value: 'experiment' },
        { label: 'Paused', value: 'paused' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'progress',
      type: 'number',
      min: 0,
      max: 100,
      admin: {
        position: 'sidebar',
        description: 'Honest completion estimate, 0–100. Shown publicly. Leave blank to hide.',
      },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Sort order on the Work index (low numbers first).' },
    },
    {
      name: 'startedAt',
      type: 'date',
      admin: { position: 'sidebar', description: 'When you started building this.' },
    },
    {
      name: 'cover',
      type: 'upload',
      relationTo: 'media',
      admin: { position: 'sidebar' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Case study',
          description: 'Every section is optional. Publish only what is true today.',
          fields: [
            {
              name: 'problem',
              type: 'richText',
              label: 'The problem',
              admin: { description: 'What is broken in the world that made this worth building?' },
            },
            {
              name: 'approach',
              type: 'richText',
              label: 'How it works',
            },
            {
              name: 'journey',
              type: 'richText',
              label: 'Build journey',
              admin: { description: 'The story so far — decisions, dead ends, turning points.' },
            },
            {
              name: 'lessons',
              type: 'richText',
              label: 'Lessons learned',
            },
            {
              name: 'vision',
              type: 'richText',
              label: 'Where it goes',
            },
          ],
        },
        {
          label: 'Architecture',
          fields: [
            {
              name: 'architectureNote',
              type: 'richText',
              label: 'Architecture overview',
            },
            {
              name: 'stack',
              type: 'array',
              label: 'Stack',
              admin: { description: 'The pieces and the job each one does.' },
              fields: [
                { name: 'name', type: 'text', required: true },
                { name: 'role', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Roadmap',
          fields: [
            {
              name: 'roadmap',
              type: 'array',
              fields: [
                { name: 'item', type: 'text', required: true },
                { name: 'done', type: 'checkbox', defaultValue: false },
              ],
            },
          ],
        },
        {
          label: 'Media',
          fields: [
            {
              name: 'gallery',
              type: 'array',
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', required: true },
                { name: 'caption', type: 'text' },
              ],
            },
            {
              name: 'videoUrl',
              type: 'text',
              label: 'Video URL',
              admin: { description: 'A demo or walkthrough video (YouTube or direct mp4 link).' },
            },
            {
              name: 'liveUrl',
              type: 'text',
              label: 'Live product URL',
            },
          ],
        },
      ],
    },
  ],
}
