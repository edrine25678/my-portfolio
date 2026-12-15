import { useContent } from '../content-context'
import { Icon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  const { content } = useContent()
  const { skillGroups } = content

  return (
    <section id="skills" className="scroll-mt-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <SectionHeading
          eyebrow="Skills"
          title="What I bring to the table"
          description="The toolkit I use across the full product lifecycle — from requirements analysis to design to deployment."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80} className="h-full">
              <div className="group h-full rounded-2xl border border-white/10 bg-zinc-900/50 p-6 transition-colors hover:border-cyan-400/30 sm:p-7">
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/15 to-violet-500/15 text-cyan-300 ring-1 ring-white/10 transition-colors group-hover:text-cyan-200">
                  <Icon name={group.icon} size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                <p className="mt-1.5 text-sm text-zinc-500">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
