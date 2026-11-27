/** Single source of truth for every internal URL in the site. */
export const ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  serviceDetail: '/services/fire-safety-engineering',
  projects: '/projects',
  products: '/products',
  insights: '/insights',
  contact: '/contact',
  quote: '/quote',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
