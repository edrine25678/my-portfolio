import portrait from '../assets/portrait.jpg'
import { useContent } from '../content-context'
import { Icon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  const { content } = useContent()
  const { profile, stats, aboutParagraphs, skillGroups } = content

  return (
    <section id="about" className="scroll-mt-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <SectionHeading
          eyebrow="About"
          title="A developer who thinks like a designer"
          description="Four disciplines, one goal: software that is useful, usable, and built on solid analysis."
        />

        <div className="grid items-stretch gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
              <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-xl border border-white/10 lg:min-h-[420px]">
                <img
                  src={portrait}
                  alt={`Portrait of ${profile.name}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <p className="flex items-center gap-2.5 text-zinc-400">
                  <Icon name="map-pin" size={16} className="text-cyan-400" />
                  {profile.location}
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2.5 text-zinc-400 transition-colors hover:text-cyan-300"
                >
                  <Icon name="mail" size={16} className="text-cyan-400" />
                  {profile.email}
                </a>
                {profile.available && (
                  <p className="flex items-center gap-2.5 text-zinc-400">
                    <span className="size-2 rounded-full bg-emerald-400" />
                    Open to opportunities
                  </p>
                )}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col">
            <Reveal delay={100}>
              <div className="space-y-5 leading-relaxed text-zinc-400">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180} className="mt-8">
              <div className="grid gap-3 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-cyan-400/20"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon name={group.icon} size={16} className="text-cyan-400" />
                      <h3 className="text-sm font-semibold text-white">{group.title}</h3>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">{group.description}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={260} className="mt-10">
              <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text font-display text-3xl font-bold text-transparent">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs tracking-wide text-zinc-500 uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
