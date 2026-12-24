import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Section from '@/components/Section'
import { experience, person, recommendation } from '@/lib/data'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <div className="space-y-4 leading-relaxed text-slate-700">
            <p>
              I started with C++ at Jimma University and went on to teach it to more than 200 students. Today I build
              mobile and web products from the first screen to the store release.
            </p>
            <p>
              Most of what I build is for people around me: farmers selling crops, students preparing for exams, job
              seekers and community groups.
            </p>
            <p>I&rsquo;m based in {person.location}, and I speak Afaan Oromo, Amharic and English.</p>
          </div>
          <figure className="mt-10 rounded-2xl bg-green-50 p-6">
            <blockquote className="font-display text-xl leading-snug">&ldquo;{recommendation.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm text-slate-600">
              <span className="block font-semibold text-slate-900">{recommendation.name}</span>
              {recommendation.role}
            </figcaption>
            <Link href={recommendation.href} className="link mt-3">
              Read the letter
            </Link>
          </figure>
        </div>
        <ol className="space-y-9">
          {experience.map((e) => (
            <li key={e.role + e.company} className="grid gap-x-8 gap-y-1 sm:grid-cols-[110px_1fr]">
              <p className="pt-0.5 text-sm font-medium text-brand-deep">{e.period}</p>
              <div>
                <h3 className="font-semibold">{e.role}</h3>
                <p className="text-sm text-slate-600">
                  {e.href ? (
                    <a href={e.href} className="hover:underline">
                      {e.company}
                    </a>
                  ) : (
                    e.company
                  )}
                </p>
                <p className="mt-2 leading-relaxed text-slate-700">{e.text}</p>
                {e.proof && (
                  <a href={e.proof.href} className="link mt-2">
                    {e.proof.label} <ArrowUpRight size={14} aria-hidden />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
