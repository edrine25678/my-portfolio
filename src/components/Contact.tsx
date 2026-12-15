import { useState, type FormEvent } from 'react'
import { useContent } from '../content-context'
import { Icon } from './Icons'
import { Reveal } from './Reveal'

type Status = 'idle' | 'sending' | 'sent' | 'fallback' | 'error'

export function Contact() {
  const { content } = useContent()
  const { profile, socials, contact, integrations } = content
  const [status, setStatus] = useState<Status>('idle')
  const [sentVia, setSentVia] = useState('')
  const directWhatsApp = Boolean(integrations?.callmebotKey && profile.whatsapp)
  const directEmail = Boolean(integrations?.web3formsKey)
  const directAll = directWhatsApp && directEmail

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const channel = submitter?.value ?? 'whatsapp'

    if (channel === 'whatsapp' && profile.whatsapp) {
      const text = `New enquiry from ${name} (${email})\n\n${message}`
      if (integrations?.callmebotKey) {
        setStatus('sending')
        try {
          await fetch(
            `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(`+${profile.whatsapp}`)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(integrations.callmebotKey)}`,
            { mode: 'no-cors' },
          )
          setSentVia('WhatsApp')
          setStatus('sent')
          form.reset()
        } catch {
          setStatus('error')
        }
        return
      }
      window.location.href = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`
      return
    }

    if (integrations?.web3formsKey) {
      setStatus('sending')
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: integrations.web3formsKey,
            subject: `Portfolio contact from ${name}`,
            from_name: name,
            name,
            email,
            message,
          }),
        })
        const result: { success?: boolean } = await response.json().catch(() => ({}))
        if (response.ok && result.success !== false) {
          setSentVia('email')
          setStatus('sent')
          form.reset()
          return
        }
        setStatus('fallback')
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio contact from ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`
      } catch {
        setStatus('fallback')
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio contact from ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`
      }
      return
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-white/5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="mb-3 flex items-center gap-3 font-mono text-xs font-medium tracking-widest text-cyan-400 uppercase">
              <span className="h-px w-8 bg-cyan-400/60" />
              Contact
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="mt-4 leading-relaxed text-zinc-400">{contact.blurb}</p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-200 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <Icon name="mail" size={17} className="text-cyan-300" />
              {profile.email}
            </a>

            <div className="mt-4 space-y-2">
              {(profile.phones ?? []).map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                  className="flex items-center gap-2.5 text-sm text-zinc-400 transition-colors hover:text-cyan-300"
                >
                  <Icon name="phone" size={15} className="text-cyan-300" />
                  {phone}
                </a>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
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
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              onInput={() => {
                if (status === 'sent' || status === 'error') setStatus('idle')
              }}
              className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-medium tracking-wide text-zinc-400 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium tracking-wide text-zinc-400 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@example.com"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-medium tracking-wide text-zinc-400 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project…"
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40 focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  name="channel"
                  value="whatsapp"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02] disabled:opacity-60"
                >
                  <Icon name="whatsapp" size={16} />
                  Send via WhatsApp
                </button>
                <button
                  type="submit"
                  name="channel"
                  value="email"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-white disabled:opacity-60"
                >
                  <Icon name="mail" size={16} />
                  Send via email
                </button>
              </div>
              {status === 'sending' && (
                <p role="status" className="mt-4 text-xs text-zinc-400">
                  Sending…
                </p>
              )}
              {status === 'sent' && (
                <p role="status" className="mt-4 text-xs text-emerald-300">
                  Message sent via {sentVia}. Thank you!
                </p>
              )}
              {status === 'fallback' && (
                <p role="status" className="mt-4 text-xs text-amber-300">
                  Email service is unavailable right now — opening your mail app instead.
                </p>
              )}
              {status === 'error' && (
                <p role="status" className="mt-4 text-xs text-rose-300">
                  Couldn’t send — please try again, or use the direct links on the left.
                </p>
              )}
              {status === 'idle' && (
                <p className="mt-4 text-xs text-zinc-500">
                  {directAll
                    ? 'Messages are delivered straight from this site — no app switching.'
                    : 'WhatsApp opens in this tab with your message ready to send; email opens your mail app.'}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
