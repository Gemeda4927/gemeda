'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Section from '@/components/Section'
import { projects } from '@/lib/data'

const filters = [
  { key: 'all', label: 'All' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'web', label: 'Web' },
] as const

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]['key']>('all')
  const shown = projects.filter((p) => filter === 'all' || p.kind === filter)

  return (
    <Section id="projects" title="Projects" tone="soft" intro="Work, university and community projects.">
      <div role="group" aria-label="Filter projects" className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
              filter === f.key
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-900'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {shown.map((p) => (
          <li key={p.title} className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[200px_1fr_220px]">
            <div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              {p.note && <p className="mt-1 text-sm text-slate-500">{p.note}</p>}
            </div>
            <div>
              <p className="max-w-xl leading-relaxed text-slate-700">{p.summary}</p>
              <p className="mt-2 text-sm text-slate-500">{p.stack.join(', ')}</p>
            </div>
            {p.links.length > 0 && (
              <div className="flex flex-wrap content-start gap-x-5 gap-y-2 md:justify-end">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} className="link" aria-label={`${p.title}: ${l.label}`}>
                    {l.label} <ArrowUpRight size={14} aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
