import { tech } from '@/lib/data'

export default function TechStrip() {
  return (
    <div className="strip">
      <div className="strip-track">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy} aria-label="Technologies I use">
            {tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
