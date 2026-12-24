import Link from 'next/link'
import Section from '@/components/Section'
import { categories, generateSlug } from '@/components/certificates'

export default function CertificateList() {
  return (
    <Section id="certificates" title="Certificates">
      <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
        {categories.map((c) => (
          <div key={c.label}>
            <h3 className="text-sm font-semibold text-brand-deep">{c.label}</h3>
            <ul className="mt-2 divide-y divide-slate-200 border-t border-slate-200">
              {c.certs.map((cert) => (
                <li key={cert.title}>
                  <Link
                    href={`/certificate/${generateSlug(cert.title)}`}
                    className="group flex items-baseline justify-between gap-6 py-3"
                  >
                    <span>
                      <span className="font-medium group-hover:underline">{cert.title}</span>
                      <span className="block text-sm text-slate-500">{cert.issuer}</span>
                    </span>
                    <span className="text-sm tabular-nums text-slate-500">{cert.year}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
