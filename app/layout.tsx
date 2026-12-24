import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'
import './globals.css'
import Chrome from '@/components/Chrome'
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

export const viewport: Viewport = { themeColor: '#f6f5f1' }

// Runs before the first paint, so a saved dark theme never flashes light.
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('theme')==='dark')d.removeAttribute('data-theme')}catch(e){}})()`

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
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Chrome />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
