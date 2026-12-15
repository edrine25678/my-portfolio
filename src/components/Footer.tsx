import { useContent } from '../content-context'

const year = new Date().getFullYear()

export function Footer() {
  const { content } = useContent()
  const { profile } = content

  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <p>
          Built with <span className="text-zinc-300">React</span>,{' '}
          <span className="text-zinc-300">TypeScript</span> &{' '}
          <span className="text-zinc-300">Tailwind CSS</span>
        </p>
        <div className="flex items-center gap-4">
          <a href="#/admin" className="transition-colors hover:text-cyan-300">
            Admin
          </a>
          <a href="#home" className="transition-colors hover:text-cyan-300">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
