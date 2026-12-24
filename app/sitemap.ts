import type { MetadataRoute } from 'next'
import { getAllSlugs } from '@/components/certificates'
import { site } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/projects', '/skills', '/contact']
  return [...pages, ...getAllSlugs().map((s) => `/certificate/${s}`)].map((path) => ({ url: `${site.url}${path}` }))
}
