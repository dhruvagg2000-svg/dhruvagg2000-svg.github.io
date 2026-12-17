import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, Linkedin, LoaderCircle, Mail, Phone, Send } from 'lucide-react'
import { profile } from '../profile'
import { ExternalLink, Reveal, SectionHeading } from './layout'

const emailDraft = import.meta.env.VITE_CONTACT_MODE === 'email'

type FormStatus = { type: 'idle' | 'sending' | 'success' | 'error'; message: string }

export function Contact() {
  const [status, setStatus] = useState<FormStatus>({ type: 'idle', message: '' })

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status.type === 'sending') return
    const form = event.currentTarget
    const payload = Object.fromEntries(new FormData(form))
    if (emailDraft) {
      const subject = encodeURIComponent(String(payload.subject).trim())
      const body = encodeURIComponent(
        `From: ${String(payload.name).trim()} <${String(payload.email).trim()}>\r\n\r\n${String(payload.message).trim()}`,
      )
      window.open(`mailto:${profile.email}?subject=${subject}&body=${body}`, '_blank', 'noopener')
      setStatus({ type: 'idle', message: 'Send the draft from your email app to complete your message.' })
      return
    }
    setStatus({ type: 'sending', message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000),
      })
      const result: { message?: string } = await response.json()
      if (!response.ok) {
        setStatus({ type: 'error', message: result.message ?? 'Your message could not be submitted. Please try again.' })
        return
      }
      form.reset()
      setStatus({ type: 'success', message: 'Thanks for reaching out. Your message was submitted.' })
    } catch {
      setStatus({ type: 'error', message: 'Your message could not be submitted. Try again or use the email link.' })
    }
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-panel">
        <div className="contact-copy">
          <SectionHeading id="contact-title" eyebrow="Contact" title="Let’s" accent="talk." />
          <p>I’m open to conversations about visual design roles, full stack development, and AI design projects in India and internationally.</p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}><Mail size={19} /><span>{profile.email}</span><ArrowUpRight size={15} /></a>
            <a href={profile.phoneHref}><Phone size={18} /><span>{profile.phone}</span><ArrowUpRight size={15} /></a>
            <ExternalLink href={profile.linkedin}><Linkedin size={18} /><span>Connect on LinkedIn</span><ArrowUpRight size={15} /></ExternalLink>
          </div>
        </div>
        <Reveal>
          <form className="contact-form" onSubmit={submit} aria-busy={status.type === 'sending'}>
            <div className="form-row">
              <label>Name<input type="text" name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
              <label>Email<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
            </div>
            <label>Subject<input type="text" name="subject" placeholder="What’s on your mind?" required maxLength={140} /></label>
            <label>Message<textarea name="message" rows={4} minLength={10} maxLength={4000} placeholder="Tell me a little about the opportunity…" required /></label>
            <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <div className="contact-actions">
            <button className="button primary" type="submit" disabled={status.type === 'sending'}>
              {status.type === 'sending' ? 'Submitting…' : emailDraft ? 'Open email draft' : 'Send message'}
              {status.type === 'sending' ? <LoaderCircle className="spin" size={18} /> : <Send size={17} />}
            </button>
            <ExternalLink href={'https://wa.me/' + profile.phone.replace(/\D/g, '')} className="whatsapp-button" label="Chat with Dhruv on WhatsApp">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path fillRule="evenodd" d="M12.06 2a9.93 9.93 0 0 0-8.61 14.88L2 22.2l5.46-1.43A9.96 9.96 0 1 0 12.06 2Zm0 1.71a8.24 8.24 0 1 1-4.19 15.34l-.3-.18-3.15.83.84-3.08-.2-.32a8.23 8.23 0 0 1 7-12.59Zm-3.2 3.73c-.2 0-.52.07-.8.37-.28.3-1.05 1.03-1.05 2.51s1.07 2.91 1.22 3.11c.15.2 2.11 3.23 5.1 4.53.71.3 1.26.48 1.69.61.71.23 1.36.2 1.87.12.57-.08 1.75-.71 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35l-1.98-.94c-.27-.1-.47-.15-.67.15-.2.3-.77.94-.94 1.13-.17.2-.35.22-.65.07-.29-.14-1.24-.45-2.36-1.44-.88-.77-1.47-1.72-1.64-2.01-.18-.3-.02-.47.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52l-.91-2.2c-.21-.5-.43-.51-.64-.52Z" />
              </svg>
            </ExternalLink>
            </div>
            <div className={`form-status is-${status.type}`} role="status" aria-live="polite">
              {status.type === 'success' && <CheckCircle2 size={17} />}{status.message}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
