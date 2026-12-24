import type { MetadataRoute } from 'next'
import { getAllSlugs } from '@/lib/certificates'
import { site } from '@/lib/data'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', ...getAllSlugs().map((s) => `/certificate/${s}/`)]
  return pages.map((path) => ({ url: `${site.url}${path}` }))
}
