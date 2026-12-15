import { projectImages } from '../content'
import { useContent } from '../content-context'
import { Icon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  const { content } = useContent()
  const { projects } = content

  return (
    <section id="projects" className="scroll-mt-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Real builds spanning full-stack development, system analysis, and UI/UX design."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const cover = project.image ? projectImages[project.image] : undefined
            return (
            <Reveal
              key={project.title}
              delay={index * 80}
              className={`h-full ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-500/5">
                <div
                  className={`relative overflow-hidden bg-gradient-to-br ${project.accent} ${index === 0 ? 'h-52 sm:h-60' : 'h-44'}`}
                >
                  {cover ? (
                    <>
                      <img
                        src={cover}
                        alt={`${project.title} front page`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-transparent to-zinc-950/10" />
                    </>
                  ) : (
                    <>
                      <div className="bg-grid absolute inset-0 opacity-40" />
                      <div className="relative flex h-full items-center justify-center">
                        <Icon
                          name={project.icon}
                          size={52}
                          strokeWidth={1.5}
                          className="text-white/70 transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    </>
                  )}
                  <span className="absolute top-4 left-4 rounded-full border border-white/10 bg-zinc-950/60 px-3 py-1 font-mono text-[10px] tracking-wide text-zinc-300 uppercase backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-300">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{project.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-5 border-t border-white/5 pt-4 text-sm">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-cyan-300 transition-colors hover:text-cyan-200"
                      >
                        <Icon name="external" size={15} />
                        {project.category.includes('UI/UX') ? 'Case study' : 'Live demo'}
                      </a>
                    )}
                    {project.codeUrl && (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                      >
                        <Icon name="github" size={15} />
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
