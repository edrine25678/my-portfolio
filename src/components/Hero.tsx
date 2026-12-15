import { useEffect, useState } from 'react'
import { useContent } from '../content-context'
import { Icon } from './Icons'

function Typewriter({ words }: { words: readonly string[] }) {
  const [state, setState] = useState({ index: 0, text: '', deleting: false })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const word = words[state.index % words.length]
    const delay = state.deleting ? (state.text === '' ? 350 : 35) : state.text === word ? 1800 : 70

    const timer = window.setTimeout(() => {
      setState((s) => {
        const current = words[s.index % words.length]
        if (!s.deleting) {
          if (s.text === current) return { ...s, deleting: true }
          return { ...s, text: current.slice(0, s.text.length + 1) }
        }
        if (s.text === '') return { index: s.index + 1, text: '', deleting: false }
        return { ...s, text: s.text.slice(0, -1) }
      })
    }, delay)

    return () => window.clearTimeout(timer)
  }, [state, words])

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return <span className="text-cyan-300">{words[0]}</span>
  }

  return (
    <span className="text-cyan-300">
      {state.text}
      <span
        aria-hidden="true"
        className="animate-blink ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] bg-cyan-300"
      />
    </span>
  )
}

export function Hero() {
  const { content } = useContent()
  const { profile, socials, skillGroups } = content

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="bg-grid mask-fade-b absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="animate-blob absolute -top-24 right-[-10%] size-[420px] rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="animate-blob absolute top-1/3 left-[-15%] size-[380px] rounded-full bg-violet-600/15 blur-3xl [animation-delay:4s]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pt-32 pb-24 lg:min-h-screen lg:grid-cols-[1.1fr_0.9fr] lg:pt-24 lg:pb-16">
        <div>
          {profile.available && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Available for new opportunities
            </p>
          )}

          <h1 className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text font-display text-5xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-4 font-display text-xl text-zinc-200 sm:text-2xl">
            <span className="text-zinc-500">I&apos;m a </span>
            <Typewriter words={profile.roles} />
          </p>

          <p className="mt-6 max-w-xl leading-relaxed text-zinc-400">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.03]"
            >
              View Projects
              <Icon
                name="arrow-right"
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Icon name={social.icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-500/20 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 shadow-2xl shadow-black/50 backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-3">
              <div className="flex gap-1.5">
                <span className="size-3 rounded-full bg-red-500/80" />
                <span className="size-3 rounded-full bg-amber-400/80" />
                <span className="size-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-zinc-500">~/portfolio — zsh</span>
              <span className="w-10" />
            </div>
            <div className="space-y-4 p-5 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
              <div>
                <p>
                  <span className="text-emerald-400">$</span> <span className="text-zinc-200">whoami</span>
                </p>
                <p className="pl-4 text-zinc-400">
                  {profile.roles.map((role) => role.toLowerCase()).join(' · ')}
                </p>
              </div>
              <div>
                <p>
                  <span className="text-emerald-400">$</span>{' '}
                  <span className="text-zinc-200">cat roles.txt</span>
                </p>
                {profile.roles.map((role) => (
                  <p key={role} className="pl-4">
                    <span className="text-cyan-400">›</span> <span className="text-zinc-300">{role}</span>
                  </p>
                ))}
              </div>
              <div>
                <p>
                  <span className="text-emerald-400">$</span>{' '}
                  <span className="text-zinc-200">&quot;let&apos;s build something&quot;</span>
                </p>
              </div>
              <p>
                <span className="text-emerald-400">$</span>{' '}
                <span className="animate-blink text-cyan-300">▍</span>
              </p>
            </div>
          </div>

          <div className="animate-float absolute -top-5 -right-3 rounded-xl border border-white/10 bg-zinc-900/90 px-3.5 py-2 font-mono text-xs text-zinc-300 shadow-lg backdrop-blur sm:-right-6">
            <span className="text-violet-400">{'</>'}</span> {skillGroups[0]?.items[0] ?? 'Laravel'}
          </div>
          <div
            className="animate-float absolute -bottom-4 -left-3 flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/90 px-3.5 py-2 text-xs text-zinc-300 shadow-lg backdrop-blur sm:-left-6"
            style={{ animationDelay: '1.5s' }}
          >
            <Icon name="pen" size={13} className="text-emerald-400" /> Figma → Code
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-500 transition-colors hover:text-cyan-300 lg:flex"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
        <Icon name="arrow-down" size={16} className="animate-bounce" />
      </a>
    </section>
  )
}
