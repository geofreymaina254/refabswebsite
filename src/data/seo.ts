import { ROUTES } from '@/lib/routes'
import { site } from './site'

export interface PageSeo {
  /** Page title. The root layout template appends " | REFABS" (unless `absoluteTitle`). */
  title: string
  /** Aim for 120–160 characters; shown in search results. */
  description: string
  path: string
  keywords?: string[]
  /** Use the title as-is, without the " | REFABS" suffix. */
  absoluteTitle?: boolean
}

/** One entry per page. Edit titles/descriptions here; pages and the sitemap both read from it. */
export const pageSeo = {
  home: {
    title: `${site.name} | ${site.tagline}`,
    absoluteTitle: true,
    description:
      'REFABS delivers fire protection engineering, intelligent safety systems and building services in Nairobi, Kenya. Talk to our experts about consultations and quotations.',
    path: ROUTES.home,
    keywords: ['fire protection engineering', 'fire safety Kenya', 'building safety', 'fire suppression systems', 'REFABS'],
  },
  about: {
    title: 'About Us',
    description:
      'Learn how REFABS engineers safer buildings through specialist fire protection knowledge, disciplined delivery and long-term partnerships across East Africa.',
    path: ROUTES.about,
    keywords: ['about REFABS', 'fire protection company Nairobi', 'fire safety consultants Kenya'],
  },
  services: {
    title: 'Fire Protection Services',
    description:
      'Fire safety engineering, system design, detection and alarm, suppression, risk assessment, testing and maintenance, all from one accountable technical partner.',
    path: ROUTES.services,
    keywords: ['fire protection services', 'fire alarm systems', 'suppression systems', 'fire risk assessment', 'fire system maintenance'],
  },
  serviceDetail: {
    title: 'Fire Safety Engineering',
    description:
      'Performance-led fire safety engineering: fire strategies, CFD and smoke modelling, evacuation analysis and risk-based assessments for complex buildings.',
    path: ROUTES.serviceDetail,
    keywords: ['fire safety engineering', 'fire strategy', 'CFD smoke modelling', 'evacuation modelling', 'performance-based fire design'],
  },
  projects: {
    title: 'Projects & Experience',
    description:
      'Selected REFABS client experience across hospitality, commercial, institutional and industrial buildings, with fire protection engineered for places that matter.',
    path: ROUTES.projects,
    keywords: ['fire protection projects', 'fire safety case studies', 'commercial fire protection'],
  },
  products: {
    title: 'Fire Protection Products & Equipment',
    description:
      'Browse a curated range of fire protection systems and equipment, supported by REFABS technical guidance on selection, supply and specification.',
    path: ROUTES.products,
    keywords: ['fire protection equipment', 'fire safety products', 'fire extinguishers', 'fire alarm panels'],
  },
  insights: {
    title: 'Insights & Resources',
    description:
      'Practical perspectives on fire engineering, building safety and system performance from the REFABS engineering team.',
    path: ROUTES.insights,
    keywords: ['fire safety insights', 'building safety articles', 'fire strategy guidance'],
  },
  contact: {
    title: 'Contact Us',
    description:
      'Speak with the REFABS team about fire engineering, protection systems or ongoing technical support. Call, email or visit our Nairobi office.',
    path: ROUTES.contact,
    keywords: ['contact REFABS', 'fire safety Nairobi', 'fire protection enquiry'],
  },
  quote: {
    title: 'Request a Quotation',
    description:
      'Tell us about your building and requirements, and the REFABS technical team will help define the right next step and provide a quotation.',
    path: ROUTES.quote,
    keywords: ['fire protection quotation', 'fire safety quote Kenya', 'request a consultation'],
  },
} satisfies Record<string, PageSeo>
