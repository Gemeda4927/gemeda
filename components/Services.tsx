import { ArrowRight } from 'lucide-react'
import Head from '@/components/Head'

const K = ({ children }: { children: string }) => <span className="k">{children}</span>
const F = ({ children }: { children: string }) => <span className="f">{children}</span>

const wires = ['M80 28 C80 70 170 50 170 86', 'M260 28 C260 70 170 50 170 86', 'M170 114 C170 150 80 130 80 172', 'M170 114 C170 150 260 130 260 172']
const nodes: [string, number, number][] = [
  ['Flutter app', 80, 14],
  ['Admin web', 260, 14],
  ['PostgreSQL', 80, 186],
  ['File storage', 260, 186],
]

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <Head title="From the first screen to the live server." sub="Most apps need all of these. I can take one part or the whole thing." />
        <div className="bento">
          <article className="card span-3 reveal">
            <p className="kicker">Mobile</p>
            <h3>Flutter and React Native apps</h3>
            <p>One codebase for Android and iOS, structured so it stays easy to change after release.</p>
            <ul className="modules">
              {['BLoC', 'Clean Architecture', 'Offline downloads', 'Audio playback', 'Push notifications', 'Play Store release'].map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>
          <article className="card span-3 reveal">
            <p className="kicker">Backend</p>
            <h3>APIs and databases</h3>
            <p>Sign-in, roles, payments and data. This is from my Learnova API:</p>
            <div className="code">
              <div className="code-head">
                <a href="https://github.com/Gemeda4927/F-Backend/blob/main/src/common/guards/origin.guard.ts">origin.guard.ts</a>
                <span>NestJS</span>
              </div>
              <pre tabIndex={0}>
                <span className="d">@Injectable</span>()
                {'\n'}
                <K>export class</K> <F>OriginGuard</F> <K>implements</K> <F>CanActivate</F> {'{'}
                {'\n  '}
                <F>canActivate</F>(context: ExecutionContext) {'{'}
                {'\n    '}
                <K>const</K> req = context.switchToHttp()
                {'\n      '}.getRequest&lt;Request&gt;()
                {'\n    '}
                <span className="d">{'// ...'}</span>
                {'\n    '}
                <K>const</K> allowed = <F>getAllowedFrontendOrigins</F>()
                {'\n    '}
                <K>if</K> (!allowed.includes(req.headers.origin))
                {'\n      '}
                <K>throw new</K> <F>ForbiddenException</F>()
                {'\n    '}
                <K>return true</K>
                {'\n  }\n}'}
              </pre>
            </div>
          </article>
          <article className="card span-2 reveal">
            <p className="kicker">Web</p>
            <h3>Websites and dashboards</h3>
            <p>Public sites, admin panels and booking tools that share the same API as the app.</p>
            <ul className="chips">
              {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'].map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
          <article className="card span-2 reveal">
            <p className="kicker">System</p>
            <h3>One API for everything</h3>
            <svg className="hub" viewBox="0 0 340 204" role="img" aria-label="A Flutter app and an admin website both connect to one API, which uses PostgreSQL and file storage">
              {wires.map((d) => (
                <path key={d} d={d} />
              ))}
              {wires.map((d, i) => (
                <path key={d} d={d} className="flow" style={{ animationDelay: `${-0.6 * i}s` }} />
              ))}
              {nodes.map(([t, x, y]) => (
                <g key={t}>
                  <rect x={x - 54} y={y - 14} width="108" height="28" rx="8" />
                  <text x={x} y={y + 4}>
                    {t}
                  </text>
                </g>
              ))}
              <g className="core">
                <rect x="110" y="86" width="120" height="28" rx="8" />
                <text x="170" y="104">
                  NestJS API
                </text>
              </g>
            </svg>
          </article>
          <article className="card span-2 reveal">
            <p className="kicker">Teaching</p>
            <h3>I explain what I build</h3>
            <ul className="checks">
              {['Mentored more than 200 C++ students', 'Ran weekly labs for two years', 'Publish AI lessons in Biibbee'].map((t) => (
                <li key={t}>
                  <ArrowRight size={15} aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
