import { useState, type ReactNode } from 'react'
import { clearContentOverride, defaultContent, loadContent, saveContent } from './content'
import type { SiteContent } from './content'
import { ContentContext } from './content-context'

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(loadContent)

  function updateContent(next: SiteContent) {
    setContent(next)
    saveContent(next)
  }

  function resetContent() {
    clearContentOverride()
    setContent(defaultContent)
  }

  return (
    <ContentContext.Provider value={{ content, updateContent, resetContent }}>
      {children}
    </ContentContext.Provider>
  )
}
