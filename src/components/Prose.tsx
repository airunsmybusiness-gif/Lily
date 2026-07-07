import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import React from 'react'

import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

export function Prose({
  data,
  className = '',
}: {
  data: DefaultTypedEditorState | null | undefined
  className?: string
}) {
  if (!data) return null
  return <LexicalRichText data={data} className={`prose ${className}`} />
}
