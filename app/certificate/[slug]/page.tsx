import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { getAdjacentCertificates, getAllSlugs, getCertificate } from '@/lib/certificates'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cert = getCertificate((await params).slug)
  if (!cert) return { title: 'Certificate not found' }
  return { title: cert.title, description: `${cert.description}. ${cert.issuer}, ${cert.year}.` }
}

export default async function CertificatePage({ params }: Props) {
  const { slug } = await params
  const cert = getCertificate(slug)
  if (!cert) notFound()
  const { prev, next } = getAdjacentCertificates(slug)

  return (
    <div className="container cert-page">
      <Link href="/#certificates" className="text-link">
        <ArrowLeft size={14} aria-hidden /> All certificates
      </Link>
      <div className={cert.imageUrl ? 'cert-grid' : 'cert-grid no-image'}>
        {cert.imageUrl && (
          <a href={cert.imageUrl} className="cert-image">
            <Image src={cert.imageUrl} alt={`${cert.title} certificate from ${cert.issuer}`} width={1800} height={1273} priority />
          </a>
        )}
        <div>
          <h1 className="title">{cert.title}</h1>
          <p className="sub">{cert.description}.</p>
          <dl className="facts">
            <div>
              <dt>Issued by</dt>
              <dd>{cert.issuer}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{cert.year}</dd>
            </div>
            <div>
              <dt>Subject</dt>
              <dd>{cert.category}</dd>
            </div>
          </dl>
          {cert.imageUrl && (
            <a href={cert.imageUrl} className="btn btn-primary">
              Open full size <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
        </div>
      </div>
      <nav className="pager" aria-label="More certificates">
        <span>
          {prev && (
            <Link href={`/certificate/${prev.slug}`} className="text-link">
              <ArrowLeft size={14} aria-hidden /> {prev.title}
            </Link>
          )}
        </span>
        <span>
          {next && (
            <Link href={`/certificate/${next.slug}`} className="text-link">
              {next.title} <ArrowRight size={14} aria-hidden />
            </Link>
          )}
        </span>
      </nav>
    </div>
  )
}
