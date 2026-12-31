import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/siteUrl'

const PAGES = ['', '/about', '/services', '/portfolio', '/store', '/agent-request', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}` }))
}
