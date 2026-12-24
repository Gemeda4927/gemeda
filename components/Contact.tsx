'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowRight } from 'lucide-react'
import { person, socials } from '@/lib/data'

const SERVICE_ID = 'service_ddftk0f'
const TEMPLATE_ID = 'template_vsl5of8'
const PUBLIC_KEY = 'h7PUBGSHAtOjbLw7N'
// Inbox the EmailJS form delivers to. Unchanged from the previous version.
const FORM_INBOX = 'gemedat471@gmail.com'

const needs = ['Mobile app', 'Website', 'API', 'Job offer', 'Something else']

export default function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    setState('sending')
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: get('name'),
          from_email: get('email'),
          subject: `Portfolio: ${get('need')}`,
          message: get('message'),
          to_email: FORM_INBOX,
          reply_to: get('email'),
        },
        PUBLIC_KEY,
      )
      form.reset()
      setState('sent')
    } catch {
      setState('error')
    }
  }

  return (
    <section id="contact" className="band">
      <div className="container contact">
        <div>
          <h2 className="title">Have something to build?</h2>
          <p className="sub">I&rsquo;m open to full-time roles and freelance projects in Flutter and full-stack development.</p>
          <a href={`mailto:${person.email}`} className="mail">
            {person.email}
          </a>
          <div className="actions">
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="btn btn-ghost">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <form onSubmit={submit} className="form">
          <div className="row-2">
            <label className="field">
              Your name
              <input name="name" required maxLength={100} autoComplete="name" />
            </label>
            <label className="field">
              Email
              <input name="email" type="email" required maxLength={200} autoComplete="email" />
            </label>
          </div>
          <fieldset>
            <legend>What do you need?</legend>
            <div className="needs">
              {needs.map((n, i) => (
                <label key={n}>
                  <input type="radio" name="need" value={n} defaultChecked={i === 0} /> {n}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="field">
            Message
            <textarea name="message" required maxLength={5000} />
          </label>
          <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending' : 'Send message'} <ArrowRight size={17} aria-hidden />
          </button>
          <p role="status" className="status">
            {state === 'sent' && <span className="ok">Sent. Thank you, I&rsquo;ll reply by email.</span>}
            {state === 'error' && (
              <span className="bad">The message didn&rsquo;t send. Please email {person.email} instead.</span>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
