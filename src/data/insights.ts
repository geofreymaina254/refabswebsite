import { ROUTES } from '@/lib/routes'
import type { Article } from '@/types'
import { images } from './images'

// Article detail pages are not part of the current design, so links point back
// to the insights index. Swap `href` for `/insights/[slug]` when they exist.
export const featuredInsight = {
  label: 'Featured insight · 7 min read',
  title: 'Designing fire safety into the building—not around it.',
  excerpt: 'Why early collaboration and engineering-led decisions create safer, more resilient outcomes.',
  image: images.building,
  imageAlt: 'Modern building exterior',
  href: ROUTES.insights,
}

export const articles: Article[] = [
  { category: 'Building safety', title: 'Understanding your building’s fire strategy', excerpt: 'What owners and operators should know about this critical document.', image: images.office, href: ROUTES.insights },
  { category: 'Systems & maintenance', title: 'The value of planned fire system maintenance', excerpt: 'How lifecycle care supports readiness, reliability and compliance.', image: images.systems, href: ROUTES.insights },
  { category: 'Technical insight', title: 'Smoke control in complex buildings', excerpt: 'The role of analysis in protecting escape routes and supporting response.', image: images.industrial, href: ROUTES.insights },
]
