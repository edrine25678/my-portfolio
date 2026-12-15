import { createContext, useContext } from 'react'
import type { SiteContent } from './content'

export type ContentContextValue = {
  content: SiteContent
  updateContent: (next: SiteContent) => void
  resetContent: () => void
}

export const ContentContext = createContext<ContentContextValue | null>(null)

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used inside <ContentProvider>')
  return ctx
}
