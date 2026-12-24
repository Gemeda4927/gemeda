'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { person, socials } from '@/lib/data'

const sections = [
  { id: 'services', label: 'What I do' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

function toggleTheme() {
  const root = document.documentElement
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  if (next === 'light') root.dataset.theme = 'light'
  else delete root.dataset.theme
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Private mode: the theme still changes, it just isn't remembered.
  }
}

const go = (href: string) => window.location.assign(href)

const commands = [
  ...sections.map((s) => ({ label: `Go to ${s.label}`, hint: 'section', run: () => go(`/#${s.id}`) })),
  { label: 'Switch light or dark theme', hint: 'action', run: toggleTheme },
  { label: 'Copy email address', hint: 'action', run: () => void navigator.clipboard?.writeText(person.email) },
  { label: 'Open resume', hint: 'pdf', run: () => go(person.resume) },
  ...socials.map((s) => ({ label: `Open ${s.label}`, hint: 'link', run: () => go(s.href) })),
]

export default function Chrome() {
  const pathname = usePathname()
  const bar = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)

  const found = useMemo(
    () => commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  )

  const openPalette = () => {
    setQuery('')
    setSelected(0)
    setMenu(false)
    if (!dialog.current?.open) dialog.current?.showModal()
  }

  const run = (i: number) => {
    const command = found[i]
    if (!command) return
    dialog.current?.close()
    command.run()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        openPalette()
      } else if (e.key === 'Escape') setMenu(false)
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty('--p', String(max > 0 ? window.scrollY / max : 0))
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('seen')
          reveal.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el))
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: '-45% 0px -50% 0px',
    })
    document.querySelectorAll('main section').forEach((el) => spy.observe(el))
    return () => {
      reveal.disconnect()
      spy.disconnect()
    }
  }, [pathname])

  return (
    <>
      <header className="nav">
        <div className="progress" ref={bar} aria-hidden />
        <div className="container">
          <Link href="/" className="logo" aria-label="Gemeda Tamiru, home">
            Gemeda<span>Tamiru</span>
          </Link>
          <nav id="menu" aria-label="Main" className={menu ? 'nav-links open' : 'nav-links'}>
            {sections.map((s) => (
              <Link key={s.id} href={`/#${s.id}`} className={active === s.id ? 'active' : ''} onClick={() => setMenu(false)}>
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <button type="button" className="icon-btn" onClick={openPalette} aria-label="Open command menu">
              <Search size={16} aria-hidden /> <kbd>Ctrl K</kbd>
            </button>
            <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Switch light or dark theme">
              <Sun size={17} className="i-sun" aria-hidden />
              <Moon size={17} className="i-moon" aria-hidden />
            </button>
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={menu}
              aria-controls="menu"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialog}
        className="cmdk"
        aria-label="Command menu"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <label>
          <Search size={17} aria-hidden />
          <span className="sr">Search commands</span>
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="commands"
            aria-activedescendant={found[selected] ? `command-${selected}` : undefined}
            placeholder="Type a command"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelected(0)
            }}
            onKeyDown={(e) => {
              if (!found.length) return
              if (e.key === 'ArrowDown') setSelected((selected + 1) % found.length)
              else if (e.key === 'ArrowUp') setSelected((selected - 1 + found.length) % found.length)
              else if (e.key === 'Enter') run(selected)
              else return
              e.preventDefault()
            }}
          />
        </label>
        <ul id="commands" role="listbox" aria-label="Commands">
          {found.map((c, i) => (
            <li
              key={c.label}
              id={`command-${i}`}
              role="option"
              aria-selected={i === selected}
              onMouseEnter={() => setSelected(i)}
              onClick={() => run(i)}
            >
              {c.label} <small>{c.hint}</small>
            </li>
          ))}
        </ul>
        {!found.length && <p className="none">Nothing matches that. Try &ldquo;work&rdquo;.</p>}
      </dialog>
    </>
  )
}
