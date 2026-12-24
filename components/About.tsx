import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Head from '@/components/Head'
import { experience, person, recommendation } from '@/lib/data'

export default function About() {
  return (
    <section id="about" className="band">
      <div className="container">
        <Head title="About me." />
        <div className="about">
          <div>
            <div className="prose reveal">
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
            <figure className="card quote reveal">
              <blockquote>&ldquo;{recommendation.quote}&rdquo;</blockquote>
              <figcaption>
                <b>{recommendation.name}</b>
                {recommendation.role}
              </figcaption>
              <Link href={recommendation.href} className="text-link">
                Read the signed letter
              </Link>
            </figure>
          </div>
          <ol className="jobs reveal">
            {experience.map((e) => (
              <li key={e.role + e.company}>
                <time>{e.period}</time>
                <div>
                  <h3>{e.role}</h3>
                  <span className="org">{e.href ? <a href={e.href}>{e.company}</a> : e.company}</span>
                  <p>{e.text}</p>
                  {e.proof && (
                    <a href={e.proof.href} className="text-link">
                      {e.proof.label} <ArrowUpRight size={14} aria-hidden />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
