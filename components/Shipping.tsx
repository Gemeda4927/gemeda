import Image from 'next/image'
import { Music } from 'lucide-react'
import Phone from '@/components/Phone'
import Section from '@/components/Section'

function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
      {items.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[88px_1fr] gap-4 py-2.5">
          <dt className="text-slate-500">{k}</dt>
          <dd className="font-medium text-slate-800">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Shipping() {
  return (
    <Section id="shipping" title="Now shipping" intro="Two apps of my own, both in closed testing on Google Play.">
      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[1.5fr_1fr]">
        <article className="grid items-start gap-8 sm:grid-cols-[1fr_200px]">
          <div>
            <Image src="/projects/biibbee-icon.webp" alt="" width={56} height={56} className="rounded-xl" />
            <h3 className="mt-4 text-xl font-semibold">Biibbee: Learn AI</h3>
            <p className="mt-2 leading-relaxed text-slate-600">
              AI from zero, one short lesson at a time. Each lesson has written notes with pictures, playgrounds you can
              touch, and a quiz that explains every answer.
            </p>
            <Facts
              items={[
                ['App', 'Flutter, BLoC'],
                ['API', 'NestJS, Prisma, PostgreSQL'],
                ['Content', '20 lessons in 2 chapters'],
                ['Hosting', 'Render'],
              ]}
            />
          </div>
          <Phone src="/projects/biibbee-quiz.webp" alt="A quiz question in Biibbee" className="hidden sm:block" />
        </article>
        <article>
          <span className="grid size-14 place-items-center rounded-xl bg-slate-900 text-green-400">
            <Music size={26} aria-hidden />
          </span>
          <h3 className="mt-4 text-xl font-semibold">Garmadu</h3>
          <p className="mt-2 leading-relaxed text-slate-600">
            Music streaming with generated cover art, a spinning vinyl player, lock-screen controls and encrypted offline
            downloads.
          </p>
          <Facts
            items={[
              ['App', 'Flutter'],
              ['API', 'NestJS, PostgreSQL on Neon'],
              ['Sign-in', 'Rotating refresh tokens'],
            ]}
          />
        </article>
      </div>
    </Section>
  )
}
