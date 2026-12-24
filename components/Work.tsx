'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  ArrowUpRight, BookOpen, Brain, Building2, Car, CloudSun, Code2, HeartHandshake, Music, Sprout, Store, Users,
} from 'lucide-react'
import { projects, type Project } from '@/lib/data'

const icons = {
  book: BookOpen, car: Car, sprout: Sprout, users: Users, building: Building2, store: Store,
  cloud: CloudSun, heart: HeartHandshake, code: Code2, music: Music, brain: Brain,
}
const filters = ['all', 'mobile', 'web'] as const

function Cover({ project }: { project: Project }) {
  const Icon = icons[project.icon]
  return (
    <div className="cover">
      <span className="tag">{project.type}</span>
      {project.featured === 'biibbee' ? (
        <div className="phones">
          <Image src="/projects/biibbee-home.webp" alt="Biibbee home screen" width={720} height={1280} />
          <Image src="/projects/biibbee-note.webp" alt="A Biibbee lesson" width={720} height={1280} />
        </div>
      ) : project.featured === 'garmadu' ? (
        <div className="vinyl" aria-hidden>
          <Icon size={26} />
        </div>
      ) : (
        <Icon size={44} strokeWidth={1.4} aria-hidden />
      )}
    </div>
  )
}

export default function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')
  const shown = projects.filter((p) => filter === 'all' || p.kind === filter)

  return (
    <section id="work" className="band">
      <div className="container">
        <div className="work-head">
          <div className="head">
            <h2 className="title">Apps and sites I have built.</h2>
            <p className="sub">Biibbee and Garmadu are my own apps, in closed testing on Google Play.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="projects">
          {shown.map((p) => (
            <article key={p.title} className={p.featured ? 'project featured' : 'project'}>
              <Cover project={p} />
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="chips">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.links.length > 0 && (
                  <div className="project-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} className="text-link" aria-label={`${p.title}: ${l.label}`}>
                        {l.label} <ArrowUpRight size={14} aria-hidden />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
