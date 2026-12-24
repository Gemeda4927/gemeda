'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Send } from 'lucide-react'
import { person, socials } from '@/lib/data'

const SERVICE_ID = 'service_ddftk0f'
const TEMPLATE_ID = 'template_vsl5of8'
const PUBLIC_KEY = 'h7PUBGSHAtOjbLw7N'
// Inbox the EmailJS form delivers to. Unchanged from the previous version.
const FORM_INBOX = 'gemedat471@gmail.com'

const field =
  'mt-1.5 block w-full rounded-lg border border-slate-600 bg-slate-800 px-3.5 py-2.5 text-base text-white focus:border-brand focus:outline-none'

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
          subject: get('subject'),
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
    <section id="contact" className="bg-slate-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Have something to build?</h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-300">
            I&rsquo;m open to full-time roles and freelance projects in Flutter and full-stack development.
          </p>
          <a
            href={`mailto:${person.email}`}
            className="mt-8 inline-block break-all text-lg font-semibold text-green-400 underline decoration-green-700 underline-offset-4 hover:decoration-green-400"
          >
            {person.email}
          </a>
          <p className="mt-2 text-sm text-slate-400">{person.location} (UTC+3)</p>
          <ul className="mt-8 flex gap-6 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="text-slate-200 hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Name
              <input name="name" required maxLength={100} autoComplete="name" className={field} />
            </label>
            <label className="text-sm font-medium">
              Email
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Subject
            <input name="subject" required maxLength={150} className={field} />
          </label>
          <label className="block text-sm font-medium">
            Message
            <textarea name="message" required rows={5} maxLength={5000} className={field} />
          </label>
          <button
            type="submit"
            disabled={state === 'sending'}
            className="btn bg-brand text-slate-950 hover:bg-green-400 disabled:opacity-60"
          >
            <Send size={16} aria-hidden /> {state === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <p role="status" className="min-h-6 text-sm">
            {state === 'sent' && <span className="text-green-400">Sent. Thank you, I&rsquo;ll reply by email.</span>}
            {state === 'error' && (
              <span className="text-amber-300">The message didn&rsquo;t send. Please email {person.email} instead.</span>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
