import type { Metadata } from 'next'
import { HERO_IMAGE } from '@/data/images'
import { site } from '@/data/site'
import type { PageSeo } from '@/data/seo'
import type { FaqItem } from '@/types'

/** Default social-sharing image (resolved against `metadataBase` set in the root layout). */
export const ogImage = {
  url: HERO_IMAGE,
  width: 1536,
  height: 864,
  alt: `${site.name}: ${site.tagline}`,
}

/**
 * Builds the full metadata for a page: title, description, canonical URL,
 * Open Graph and Twitter card. Note that Next.js replaces (not merges) the
 * `openGraph` / `twitter` objects from the layout, so each page needs them in full.
 */
export function createMetadata({ title, description, path, keywords, absoluteTitle = false }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  }
}

/* ---------- Structured data (JSON-LD) ---------- */

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${site.url}/#organization`,
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/icon.png`,
  image: `${site.url}${HERO_IMAGE}`,
  telephone: site.phone,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.addressLines[0],
    addressLocality: 'Nairobi',
    addressCountry: 'KE',
  },
  // Skips the "#" placeholders in data/site.ts until real profile URLs are added.
  sameAs: Object.values(site.socials).filter((url) => url.startsWith('http')),
}

export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

export function breadcrumbSchema(trail: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${site.url}${path}`,
    })),
  }
}
