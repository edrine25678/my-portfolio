import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="mb-3 flex items-center gap-3 font-mono text-xs font-medium tracking-widest text-cyan-400 uppercase">
        <span className="h-px w-8 bg-cyan-400/60" />
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-zinc-400">{description}</p>}
    </Reveal>
  )
}
