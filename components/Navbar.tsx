'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Download, Menu, X } from 'lucide-react'
import { person } from '@/lib/data'

const links = [
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Certificates', href: '/#certificates' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          {person.name}
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-slate-600 transition-colors hover:text-slate-950">
              {l.label}
            </Link>
          ))}
          <a
            href={person.resume}
            download="Gemeda_Tamiru_Resume.pdf"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-300 px-4 text-sm font-semibold transition-colors hover:border-slate-900"
          >
            <Download size={14} aria-hidden /> Resume
          </a>
        </div>
        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white px-5 pb-5 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-slate-100 py-3.5 font-medium"
            >
              {l.label}
            </Link>
          ))}
          <a href={person.resume} download="Gemeda_Tamiru_Resume.pdf" className="btn btn-primary mt-4 w-full">
            <Download size={16} aria-hidden /> Download resume
          </a>
        </div>
      )}
    </header>
  )
}
