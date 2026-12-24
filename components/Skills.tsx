import Section from '@/components/Section'
import { skills } from '@/lib/data'

export default function Skills() {
  return (
    <Section id="skills" title="What I work with" tone="soft">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="border-b-2 border-brand pb-2 font-semibold">{s.group}</dt>
            {s.items.map((i) => (
              <dd key={i} className="pt-2.5 text-slate-700">
                {i}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </Section>
  )
}
