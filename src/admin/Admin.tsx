import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import type { IconName } from '../components/Icons'
import { Icon } from '../components/Icons'
import {
  ADMIN_SESSION_KEY,
  defaultContent,
  downloadContent,
  isSiteContent,
  projectImages,
} from '../content'
import type { SiteContent } from '../content'
import { useContent } from '../content-context'

const ADMIN_PASSWORD: string = import.meta.env.VITE_ADMIN_PASSWORD || 'edrine2026'

const ICON_NAMES: IconName[] = [
  'code',
  'chart',
  'layout',
  'pen',
  'shield',
  'github',
  'mail',
  'map-pin',
  'external',
  'send',
  'linkedin',
  'dribbble',
  'arrow-down',
  'arrow-right',
  'menu',
  'close',
]

const ACCENTS = [
  { label: 'Violet', value: 'from-violet-500/25 to-fuchsia-600/10' },
  { label: 'Cyan', value: 'from-cyan-500/25 to-blue-600/10' },
  { label: 'Emerald', value: 'from-emerald-500/25 to-teal-600/10' },
  { label: 'Fuchsia', value: 'from-fuchsia-500/25 to-pink-600/10' },
  { label: 'Teal', value: 'from-teal-500/25 to-emerald-600/10' },
  { label: 'Amber', value: 'from-amber-500/25 to-orange-600/10' },
  { label: 'Rose', value: 'from-rose-500/25 to-red-600/10' },
  { label: 'Sky', value: 'from-sky-500/25 to-indigo-600/10' },
]

const IMAGE_OPTIONS = [
  { label: 'Gradient cover (no screenshot)', value: '' },
  ...Object.keys(projectImages).map((key) => ({ label: key, value: key })),
]

const ICON_OPTIONS = ICON_NAMES.map((name) => ({ label: name, value: name }))

type Tab = 'profile' | 'about' | 'skills' | 'projects' | 'experience'

const TABS: { id: Tab; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'about', label: 'About & Contact' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
]

const labelClass = 'mb-1.5 block text-xs font-medium tracking-wide text-zinc-400 uppercase'
const inputClass =
  'w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 transition-colors focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40 focus:outline-none'
const textareaClass = `${inputClass} resize-y leading-relaxed`

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: string
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </label>
  )
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  rows?: number
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <textarea
        value={value}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        className={textareaClass}
      />
    </label>
  )
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { label: string; value: string }[]
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-zinc-900">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function ListField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
}) {
  const [text, setText] = useState(value.join(', '))
  const lastEmitted = useRef(value.join(', '))
  const joined = value.join(', ')

  useEffect(() => {
    if (joined !== lastEmitted.current) {
      lastEmitted.current = joined
      setText(joined)
    }
  }, [joined])

  function handle(next: string) {
    setText(next)
    const parsed = next
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
    lastEmitted.current = parsed.join(', ')
    onChange(parsed)
  }

  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <input
        value={text}
        onChange={(event) => handle(event.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
      <span className="mt-1 block text-xs text-zinc-600">Separate items with commas.</span>
    </label>
  )
}

function ParagraphsField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string[]
  onChange: (value: string[]) => void
}) {
  const [text, setText] = useState(value.join('\n\n'))
  const lastValue = useRef(value.join('\n\n'))
  const joined = value.join('\n\n')

  useEffect(() => {
    if (joined !== lastValue.current) {
      lastValue.current = joined
      setText(joined)
    }
  }, [joined])

  function commit(next: string) {
    const parsed = next
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean)
    lastValue.current = parsed.join('\n\n')
    onChange(parsed)
  }

  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <textarea
        value={text}
        rows={9}
        onChange={(event) => setText(event.target.value)}
        onBlur={() => commit(text)}
        className={textareaClass}
      />
      <span className="mt-1 block text-xs text-zinc-600">Separate paragraphs with a blank line.</span>
    </label>
  )
}

function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
      <h2 className="mb-5 font-display text-lg font-semibold text-white">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

function RowActions({
  onUp,
  onDown,
  onRemove,
}: {
  onUp?: () => void
  onDown?: () => void
  onRemove: () => void
}) {
  return (
    <div className="flex items-center gap-2">
      {onUp && (
        <button
          type="button"
          onClick={onUp}
          aria-label="Move up"
          className="rounded-md border border-white/10 px-2 py-1 text-xs text-zinc-400 transition-colors hover:text-white"
        >
          ↑
        </button>
      )}
      {onDown && (
        <button
          type="button"
          onClick={onDown}
          aria-label="Move down"
          className="rounded-md border border-white/10 px-2 py-1 text-xs text-zinc-400 transition-colors hover:text-white"
        >
          ↓
        </button>
      )}
      <button
        type="button"
        onClick={onRemove}
        className="rounded-md border border-rose-400/20 px-2.5 py-1 text-xs text-rose-300 transition-colors hover:bg-rose-400/10"
      >
        Remove
      </button>
    </div>
  )
}

export function Admin() {
  const { content, updateContent, resetContent } = useContent()
  const [authed, setAuthed] = useState(
    () => window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1',
  )
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [tab, setTab] = useState<Tab>('profile')
  const [draft, setDraft] = useState<SiteContent>(content)
  const [notice, setNotice] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)

  function mutate(fn: (next: SiteContent) => void) {
    setDraft((prev) => {
      const next = structuredClone(prev)
      fn(next)
      return next
    })
    setNotice('')
  }

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (password === ADMIN_PASSWORD) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1')
      setAuthed(true)
      setDraft(content)
      setPassword('')
      setError('')
    } else {
      setError('Wrong password. Check VITE_ADMIN_PASSWORD in your .env file.')
    }
  }

  function handleLogout() {
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
    setAuthed(false)
    setNotice('')
  }

  function handleSave() {
    updateContent(draft)
    setNotice('Saved in this browser.')
  }

  function handleExport() {
    downloadContent(draft)
    setNotice('content.json downloaded. Replace src/content.json with it, then redeploy to publish.')
  }

  function handleReset() {
    if (!window.confirm('Discard saved edits and restore the content.json defaults?')) return
    resetContent()
    setDraft(defaultContent)
    setNotice('Restored defaults from content.json.')
  }

  function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    file.text().then((text) => {
      try {
        const parsed: unknown = JSON.parse(text)
        if (!isSiteContent(parsed)) throw new Error('invalid content file')
        setDraft(parsed)
        updateContent(parsed)
        setNotice(`Imported ${file.name}.`)
      } catch {
        setNotice('Import failed — this is not a valid content.json file.')
      }
    })
    event.target.value = ''
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-zinc-300">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900/60 p-8"
        >
          <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-white">
            <Icon name="shield" size={18} className="text-cyan-400" />
            Content admin
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Sign in to edit the portfolio content. The password is set via{' '}
            <code className="text-zinc-300">VITE_ADMIN_PASSWORD</code> in <code className="text-zinc-300">.env</code>.
          </p>
          <div className="mt-6">
            <label className="block">
              <span className={labelClass}>Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoFocus
                className={inputClass}
              />
            </label>
          </div>
          {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02]"
          >
            Sign in
          </button>
          <a href="#home" className="mt-4 block text-center text-sm text-zinc-500 hover:text-cyan-300">
            ← Back to site
          </a>
        </form>
      </div>
    )
  }

  const unsaved = JSON.stringify(draft) !== JSON.stringify(content)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <p className="flex items-center gap-2.5 font-display text-sm font-semibold text-white">
            <Icon name="shield" size={16} className="text-cyan-400" />
            Content admin
          </p>
          <div className="flex items-center gap-4 text-sm">
            <a href="#home" className="text-zinc-400 transition-colors hover:text-cyan-300">
              View site
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="text-zinc-400 transition-colors hover:text-rose-300"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-4">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                tab === item.id ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02]"
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            Export content.json
          </button>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            Import…
          </button>
          <input ref={fileInput} type="file" accept="application/json" onChange={handleImport} className="hidden" />
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-rose-400/20 px-5 py-2.5 text-sm text-rose-300 transition-colors hover:bg-rose-400/10"
          >
            Reset to file defaults
          </button>
          {unsaved && <span className="text-xs text-amber-300">Unsaved changes</span>}
        </div>
        {notice && <p className="mt-3 text-sm text-cyan-300">{notice}</p>}

        <div className="mt-6 space-y-6">
          {tab === 'profile' && (
            <>
              <SectionCard title="Identity">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" value={draft.profile.name} onChange={(v) => mutate((d) => { d.profile.name = v })} />
                  <Field label="Initials (logo)" value={draft.profile.initials} onChange={(v) => mutate((d) => { d.profile.initials = v })} />
                </div>
                <Field label="Tagline" value={draft.profile.tagline} onChange={(v) => mutate((d) => { d.profile.tagline = v })} />
                <ListField label="Roles (typewriter)" value={draft.profile.roles} onChange={(v) => mutate((d) => { d.profile.roles = v })} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Location" value={draft.profile.location} onChange={(v) => mutate((d) => { d.profile.location = v })} />
                  <Field label="Email" type="email" value={draft.profile.email} onChange={(v) => mutate((d) => { d.profile.email = v })} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="WhatsApp number (digits, with country code)"
                    value={draft.profile.whatsapp ?? ''}
                    placeholder="256743034372"
                    onChange={(v) => mutate((d) => { d.profile.whatsapp = v.replace(/[^\d]/g, '') })}
                  />
                  <ListField
                    label="Phone numbers (contact section)"
                    value={draft.profile.phones ?? []}
                    onChange={(v) => mutate((d) => { d.profile.phones = v })}
                  />
                </div>
                <label className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <input
                    type="checkbox"
                    checked={draft.profile.available}
                    onChange={(e) => mutate((d) => { d.profile.available = e.target.checked })}
                    className="size-4 accent-cyan-400"
                  />
                  Show “available for opportunities” badges
                </label>
              </SectionCard>

              <SectionCard title="Social links">
                {draft.socials.map((social, index) => (
                  <div key={index} className="grid gap-3 rounded-xl border border-white/5 p-4 sm:grid-cols-[1fr_1.5fr_auto_auto] sm:items-end">
                    <Field label="Label" value={social.label} onChange={(v) => mutate((d) => { d.socials[index].label = v })} />
                    <Field label="URL" value={social.href} onChange={(v) => mutate((d) => { d.socials[index].href = v })} />
                    <SelectField label="Icon" value={social.icon} options={ICON_OPTIONS} onChange={(v) => mutate((d) => { d.socials[index].icon = v as IconName })} />
                    <button
                      type="button"
                      onClick={() => mutate((d) => { d.socials.splice(index, 1) })}
                      className="rounded-md border border-rose-400/20 px-2.5 py-2.5 text-xs text-rose-300 hover:bg-rose-400/10"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => mutate((d) => { d.socials.push({ label: 'LinkedIn', href: 'https://', icon: 'linkedin' }) })}
                  className="text-sm text-cyan-300 hover:text-cyan-200"
                >
                  + Add social link
                </button>
              </SectionCard>

              <SectionCard title="Stats">
                {draft.stats.map((stat, index) => (
                  <div key={index} className="grid gap-3 rounded-xl border border-white/5 p-4 sm:grid-cols-[0.6fr_1.4fr_auto] sm:items-end">
                    <Field label="Value" value={stat.value} onChange={(v) => mutate((d) => { d.stats[index].value = v })} />
                    <Field label="Label" value={stat.label} onChange={(v) => mutate((d) => { d.stats[index].label = v })} />
                    <button
                      type="button"
                      onClick={() => mutate((d) => { d.stats.splice(index, 1) })}
                      className="rounded-md border border-rose-400/20 px-2.5 py-2.5 text-xs text-rose-300 hover:bg-rose-400/10"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => mutate((d) => { d.stats.push({ value: '0', label: 'New stat' }) })}
                  className="text-sm text-cyan-300 hover:text-cyan-200"
                >
                  + Add stat
                </button>
              </SectionCard>
            </>
          )}

          {tab === 'about' && (
            <>
              <SectionCard title="About section">
                <ParagraphsField
                  label="Bio paragraphs"
                  value={draft.aboutParagraphs}
                  onChange={(v) => mutate((d) => { d.aboutParagraphs = v })}
                />
              </SectionCard>

              <SectionCard title="Contact section">
                <Field label="Heading" value={draft.contact.heading} onChange={(v) => mutate((d) => { d.contact.heading = v })} />
                <TextAreaField label="Blurb" value={draft.contact.blurb} rows={3} onChange={(v) => mutate((d) => { d.contact.blurb = v })} />
              </SectionCard>

              <SectionCard title="Message delivery (optional)">
                <p className="-mt-2 text-xs leading-relaxed text-zinc-500">
                  Add free service keys to deliver messages straight from the form — no app switching.
                  Leave empty to fall back to opening WhatsApp / the mail app. Keys are public in the
                  shipped site.
                </p>
                <Field
                  label="Web3Forms access key (email)"
                  value={draft.integrations?.web3formsKey ?? ''}
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  onChange={(v) =>
                    mutate((d) => {
                      d.integrations ??= { web3formsKey: '', callmebotKey: '' }
                      d.integrations.web3formsKey = v
                    })
                  }
                />
                <Field
                  label="CallMeBot API key (WhatsApp)"
                  value={draft.integrations?.callmebotKey ?? ''}
                  placeholder="123456"
                  onChange={(v) =>
                    mutate((d) => {
                      d.integrations ??= { web3formsKey: '', callmebotKey: '' }
                      d.integrations.callmebotKey = v
                    })
                  }
                />
                <p className="text-xs leading-relaxed text-zinc-600">
                  Email: get a free access key at web3forms.com. WhatsApp: send “I allow callmebot to send
                  me messages” from +256 743 034 372 to +34 644 51 95 23 and use the key CallMeBot replies
                  with. Save, then Export content.json and redeploy to publish.
                </p>
              </SectionCard>
            </>
          )}

          {tab === 'skills' && (
            <SectionCard title="Skill groups">
              {draft.skillGroups.map((group, index) => (
                <div key={index} className="rounded-xl border border-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-white">{group.title || 'Untitled group'}</p>
                    <RowActions
                      onUp={index > 0 ? () => mutate((d) => { const [moved] = d.skillGroups.splice(index, 1); d.skillGroups.splice(index - 1, 0, moved) }) : undefined}
                      onDown={index < draft.skillGroups.length - 1 ? () => mutate((d) => { const [moved] = d.skillGroups.splice(index, 1); d.skillGroups.splice(index + 1, 0, moved) }) : undefined}
                      onRemove={() => mutate((d) => { d.skillGroups.splice(index, 1) })}
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="grid gap-3 sm:grid-cols-[1fr_0.7fr]">
                      <Field label="Title" value={group.title} onChange={(v) => mutate((d) => { d.skillGroups[index].title = v })} />
                      <SelectField label="Icon" value={group.icon} options={ICON_OPTIONS} onChange={(v) => mutate((d) => { d.skillGroups[index].icon = v as IconName })} />
                    </div>
                    <Field label="Description" value={group.description} onChange={(v) => mutate((d) => { d.skillGroups[index].description = v })} />
                    <ListField label="Skills" value={group.items} onChange={(v) => mutate((d) => { d.skillGroups[index].items = v })} />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => mutate((d) => { d.skillGroups.push({ icon: 'code', title: 'New group', description: '', items: [] }) })}
                className="text-sm text-cyan-300 hover:text-cyan-200"
              >
                + Add skill group
              </button>
            </SectionCard>
          )}

          {tab === 'projects' && (
            <SectionCard title="Projects">
              <p className="-mt-2 text-xs text-zinc-500">
                The first project is the featured wide card. Use ↑ / ↓ to change the order.
              </p>
              {draft.projects.map((project, index) => (
                <details key={index} className="group rounded-xl border border-white/5 p-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-medium text-white">
                    <span>
                      {index + 1}. {project.title || 'Untitled project'}
                    </span>
                    <span className="text-xs font-normal text-zinc-500 group-open:hidden">Edit</span>
                  </summary>
                  <div className="mt-4 space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Title" value={project.title} onChange={(v) => mutate((d) => { d.projects[index].title = v })} />
                      <Field label="Category badge" value={project.category} onChange={(v) => mutate((d) => { d.projects[index].category = v })} />
                    </div>
                    <TextAreaField label="Description" value={project.description} rows={3} onChange={(v) => mutate((d) => { d.projects[index].description = v })} />
                    <ListField label="Tags" value={project.tags} onChange={(v) => mutate((d) => { d.projects[index].tags = v })} />
                    <div className="grid gap-3 sm:grid-cols-3">
                      <SelectField label="Icon" value={project.icon} options={ICON_OPTIONS} onChange={(v) => mutate((d) => { d.projects[index].icon = v as IconName })} />
                      <SelectField label="Cover image" value={project.image ?? ''} options={IMAGE_OPTIONS} onChange={(v) => mutate((d) => { if (v) { d.projects[index].image = v } else { delete d.projects[index].image } })} />
                      <SelectField label="Gradient accent" value={project.accent} options={ACCENTS} onChange={(v) => mutate((d) => { d.projects[index].accent = v })} />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field label="Live demo URL" value={project.demoUrl ?? ''} onChange={(v) => mutate((d) => { if (v) { d.projects[index].demoUrl = v } else { delete d.projects[index].demoUrl } })} />
                      <Field label="Source code URL" value={project.codeUrl ?? ''} onChange={(v) => mutate((d) => { if (v) { d.projects[index].codeUrl = v } else { delete d.projects[index].codeUrl } })} />
                    </div>
                    <RowActions
                      onUp={index > 0 ? () => mutate((d) => { const [moved] = d.projects.splice(index, 1); d.projects.splice(index - 1, 0, moved) }) : undefined}
                      onDown={index < draft.projects.length - 1 ? () => mutate((d) => { const [moved] = d.projects.splice(index, 1); d.projects.splice(index + 1, 0, moved) }) : undefined}
                      onRemove={() => mutate((d) => { d.projects.splice(index, 1) })}
                    />
                  </div>
                </details>
              ))}
              <button
                type="button"
                onClick={() =>
                  mutate((d) => {
                    d.projects.push({
                      title: 'New project',
                      category: 'Category',
                      description: '',
                      tags: [],
                      icon: 'code',
                      accent: 'from-cyan-500/25 to-blue-600/10',
                    })
                  })
                }
                className="text-sm text-cyan-300 hover:text-cyan-200"
              >
                + Add project
              </button>
            </SectionCard>
          )}

          {tab === 'experience' && (
            <SectionCard title="Experience & education">
              {draft.experience.map((item, index) => (
                <div key={index} className="rounded-xl border border-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-white">{item.role || 'Untitled entry'}</p>
                    <RowActions
                      onUp={index > 0 ? () => mutate((d) => { const [moved] = d.experience.splice(index, 1); d.experience.splice(index - 1, 0, moved) }) : undefined}
                      onDown={index < draft.experience.length - 1 ? () => mutate((d) => { const [moved] = d.experience.splice(index, 1); d.experience.splice(index + 1, 0, moved) }) : undefined}
                      onRemove={() => mutate((d) => { d.experience.splice(index, 1) })}
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Field label="Period" value={item.period} onChange={(v) => mutate((d) => { d.experience[index].period = v })} />
                      <Field label="Role" value={item.role} onChange={(v) => mutate((d) => { d.experience[index].role = v })} />
                      <Field label="Company / school" value={item.company} onChange={(v) => mutate((d) => { d.experience[index].company = v })} />
                    </div>
                    <TextAreaField label="Description" value={item.description} rows={3} onChange={(v) => mutate((d) => { d.experience[index].description = v })} />
                    <ListField label="Tags" value={item.tags} onChange={(v) => mutate((d) => { d.experience[index].tags = v })} />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  mutate((d) => {
                    d.experience.push({ period: 'Year', role: 'Role', company: 'Company', description: '', tags: [] })
                  })
                }
                className="text-sm text-cyan-300 hover:text-cyan-200"
              >
                + Add entry
              </button>
            </SectionCard>
          )}
        </div>

        <p className="mt-10 border-t border-white/5 pt-6 text-xs leading-relaxed text-zinc-600">
          Edits are stored in this browser (localStorage) and are visible only to you. To publish for
          everyone: click “Export content.json”, replace <code>src/content.json</code> in the project with
          the downloaded file, then rebuild/redeploy. Images live in <code>src/assets/projects/</code> and
          are mapped in <code>src/content.ts</code>.
        </p>
      </main>
    </div>
  )
}
