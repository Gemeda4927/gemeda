import Link from 'next/link'
import Head from '@/components/Head'
import { getAllCertificates } from '@/lib/certificates'

export default function Certificates() {
  return (
    <section id="certificates">
      <div className="container">
        <Head title="Certificates." />
        <ul className="certs reveal">
          {getAllCertificates().map((c) => (
            <li key={c.slug}>
              <Link href={`/certificate/${c.slug}`}>
                <small>{c.year}</small>
                <b>{c.title}</b>
                <span>{c.issuer}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
