import type { GlobalConfig } from 'payload'

export const About: GlobalConfig = {
  slug: 'about',
  label: 'About page',
  access: { read: () => true },
  fields: [
    {
      name: 'body',
      type: 'richText',
      required: true,
      admin: { description: 'The honest story. No founder myth, no buzzwords.' },
    },
    {
      name: 'now',
      type: 'textarea',
      label: 'Right now',
      admin: { description: 'What you are focused on at the moment. One or two sentences.' },
    },
  ],
}
