import { ArrowRight, Check, FileText } from 'lucide-react'
import { person, workLog } from '@/lib/data'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <h1>
            I build the whole app, not <span className="strike">just the screens</span>.
          </h1>
          <p className="lede">
            I&rsquo;m {person.name}, a software engineer in Addis Ababa. I make the Flutter app, the API behind it, the
            database and the store release.
          </p>
          <p className="terminal" aria-hidden>
            gemeda ship --app <b>your-idea</b>
          </p>
          <div className="actions">
            <a href="#work" className="btn btn-primary">
              See my work <ArrowRight size={17} aria-hidden />
            </a>
            <a href={person.resume} className="btn btn-ghost">
              <FileText size={17} aria-hidden /> Resume
            </a>
          </div>
          <ul className="proof">
            {['Flutter apps', 'NestJS APIs', 'Next.js websites'].map((t) => (
              <li key={t}>
                <Check size={16} aria-hidden /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="log">
          <div className="log-head">
            <span className="dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            work.log
          </div>
          <table>
            <caption className="sr">Recent work, newest first</caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Where</th>
                <th scope="col">Event</th>
                <th scope="col">State</th>
              </tr>
            </thead>
            <tbody>
              {workLog.map((row, i) => (
                <tr key={row.date + row.event} style={{ '--i': i } as React.CSSProperties}>
                  <td>
                    <time dateTime={row.date}>{row.date}</time>
                  </td>
                  <td className="ref">{row.ref}</td>
                  <td>{row.event}</td>
                  <td>
                    <span className={`badge ${row.state}`}>{row.label}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="log-foot">
            <span>
              now <b>Software Engineer at OTech</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
