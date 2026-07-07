import type { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Site settings',
  access: { read: () => true },
  fields: [
    { name: 'siteName', type: 'text', required: true, defaultValue: 'Lily' },
    {
      name: 'tagline',
      type: 'text',
      required: true,
      defaultValue: 'One Person. Infinite Leverage.',
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      admin: { description: 'Used for search engines and link previews.' },
    },
    { name: 'email', type: 'email' },
    {
      name: 'links',
      type: 'array',
      label: 'Elsewhere',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
