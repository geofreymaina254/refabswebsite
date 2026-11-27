import type { MetadataRoute } from 'next'
import { ROUTES } from '@/lib/routes'
import { site } from '@/data/site'
import { pageSeo } from '@/data/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return Object.values(pageSeo).map(({ path }) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === ROUTES.home ? 'weekly' : 'monthly',
    priority: path === ROUTES.home ? 1 : path === ROUTES.quote || path === ROUTES.services ? 0.9 : 0.7,
  }))
}
