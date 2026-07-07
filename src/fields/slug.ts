import type { Field, FieldHook } from 'payload'

const format = (val: string): string =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

const fillFromTitle: FieldHook = ({ value, data }) => {
  if (typeof value === 'string' && value.length > 0) return format(value)
  if (typeof data?.title === 'string' && data.title.length > 0) return format(data.title)
  return value
}

export const slugField = (): Field => ({
  name: 'slug',
  type: 'text',
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'URL identifier. Leave blank to generate from the title.',
  },
  hooks: {
    beforeValidate: [fillFromTitle],
  },
})
