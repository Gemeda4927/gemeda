import { person, socials } from '@/lib/data'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot">
          <p>
            © {new Date().getFullYear()} {person.name}, {person.location}
          </p>
          <nav aria-label="Footer">
            {socials.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
            <a href="https://github.com/Gemeda4927/gemeda">Source code</a>
          </nav>
        </div>
        <p className="wordmark" aria-hidden>
          Gemeda
        </p>
      </div>
    </footer>
  )
}
