import { useContent } from '../content-context'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  const { content } = useContent()
  const { experience } = content

  return (
    <section id="experience" className="scroll-mt-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <SectionHeading
          eyebrow="Experience"
          title="Experience & education"
          description="My studies and internship so far — foundations across development, analysis, design, and IT operations."
        />

        <div className="relative space-y-8 before:absolute before:inset-y-0 before:left-[5px] before:w-px before:bg-white/10">
          {experience.map((item, index) => (
            <Reveal key={`${item.role}-${item.company}`} delay={index * 60}>
              <div className="relative pl-8 sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-0 size-[11px] rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 ring-4 ring-zinc-950"
                />
                <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-5 transition-colors hover:border-cyan-400/30 sm:p-6">
                  <p className="font-mono text-xs tracking-wide text-cyan-400">{item.period}</p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                    {item.role}
                    <span className="mx-2 text-zinc-600">·</span>
                    <span className="font-normal text-zinc-400">{item.company}</span>
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">{item.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
