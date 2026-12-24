import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/fraunces'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { person, site, socials } from '@/lib/data'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s | Gemeda Tamiru' },
  description: site.description,
  authors: [{ name: person.name, url: site.url }],
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: person.name,
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: site.title }],
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description, images: ['/og.png'] },
}

export const viewport: Viewport = { themeColor: '#ffffff' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  url: site.url,
  jobTitle: person.role,
  worksFor: { '@type': 'Organization', name: person.company, url: person.companyUrl },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Jimma University' },
  sameAs: socials.map((s) => s.href),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
