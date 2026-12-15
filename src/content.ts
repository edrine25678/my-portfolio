import type { IconName } from './components/Icons'
import rawContent from './content.json'
import vjflixShot from './assets/projects/vjflix.jpg'
import shoeHavenShot from './assets/projects/shoe-haven.jpg'
import brxShot from './assets/projects/brx-agro.jpg'
import executiveShot from './assets/projects/executive-scents.jpg'
import internshipShot from './assets/projects/internship.jpg'

export type SocialLink = {
  label: string
  href: string
  icon: IconName
}

export type Stat = {
  value: string
  label: string
}

export type SkillGroup = {
  icon: IconName
  title: string
  description: string
  items: string[]
}

export type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  icon: IconName
  image?: string
  accent: string
  demoUrl?: string
  codeUrl?: string
}

export type ExperienceItem = {
  period: string
  role: string
  company: string
  description: string
  tags: string[]
}

export type Profile = {
  name: string
  initials: string
  roles: string[]
  tagline: string
  location: string
  email: string
  phones: string[]
  whatsapp: string
  available: boolean
}

export type SiteContent = {
  profile: Profile
  socials: SocialLink[]
  stats: Stat[]
  aboutParagraphs: string[]
  skillGroups: SkillGroup[]
  projects: Project[]
  experience: ExperienceItem[]
  contact: { heading: string; blurb: string }
  integrations?: { web3formsKey: string; callmebotKey: string }
}

export const projectImages: Record<string, string> = {
  vjflix: vjflixShot,
  'shoe-haven': shoeHavenShot,
  'brx-agro': brxShot,
  'executive-scents': executiveShot,
  internship: internshipShot,
}

export const defaultContent = rawContent as unknown as SiteContent

export const CONTENT_STORAGE_KEY = 'portfolio.content.v1'
export const ADMIN_SESSION_KEY = 'portfolio.admin.session'

export function isSiteContent(value: unknown): value is SiteContent {
  if (!value || typeof value !== 'object') return false
  const c = value as Record<string, unknown>
  const profile = c.profile as Record<string, unknown> | undefined
  return (
    !!profile &&
    typeof profile.name === 'string' &&
    Array.isArray(c.socials) &&
    Array.isArray(c.stats) &&
    Array.isArray(c.aboutParagraphs) &&
    Array.isArray(c.skillGroups) &&
    Array.isArray(c.projects) &&
    Array.isArray(c.experience) &&
    !!c.contact &&
    typeof c.contact === 'object'
  )
}

export function loadContent(): SiteContent {
  try {
    const stored = window.localStorage.getItem(CONTENT_STORAGE_KEY)
    if (stored) {
      const parsed: unknown = JSON.parse(stored)
      if (isSiteContent(parsed)) return parsed
    }
  } catch {
    // fall through to defaults
  }
  return defaultContent
}

export function saveContent(content: SiteContent) {
  window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content))
}

export function clearContentOverride() {
  window.localStorage.removeItem(CONTENT_STORAGE_KEY)
}

export function downloadContent(content: SiteContent) {
  const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'content.json'
  link.click()
  URL.revokeObjectURL(url)
}
