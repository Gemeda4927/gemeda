import { ArrowDown, Mail } from 'lucide-react'
import Phone from '@/components/Phone'
import { person, socials } from '@/lib/data'

export default function Hero() {
  return (
    <section className="overflow-hidden bg-green-50">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <div className="lg:pb-20">
          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl">
            I build the whole app, and ship it.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-700">
            I&rsquo;m {person.name}, a software engineer in Addis Ababa. I make the Flutter app, the API behind it, the
            database and the store release.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/#projects" className="btn btn-primary">
              See my projects <ArrowDown size={16} aria-hidden />
            </a>
            <a href={`mailto:${person.email}`} className="btn btn-quiet bg-white">
              <Mail size={16} aria-hidden /> Email me
            </a>
          </div>
          <p className="mt-8 text-sm text-slate-600">
            Now at{' '}
            <a className="font-medium text-slate-900 underline decoration-green-400 underline-offset-4" href={person.companyUrl}>
              OTech Engineering
            </a>
          </p>
          <ul className="mt-3 flex gap-5 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a className="link" href={s.href}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto flex h-[330px] w-full items-start sm:h-[520px] max-w-[460px] justify-center gap-4 sm:gap-6">
          <Phone
            src="/projects/biibbee-home.webp"
            alt="Biibbee home screen"
            className="mt-14 w-1/2"
            priority
          />
          <Phone src="/projects/biibbee-note.webp" alt="A written lesson in Biibbee" className="w-1/2" priority />
        </div>
      </div>
    </section>
  )
}
