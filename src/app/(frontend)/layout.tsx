import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import JsonLd from '@/components/seo/JsonLd'
import { site } from '@/data/site'
import { pageSeo } from '@/data/seo'
import { createMetadata, organizationSchema } from '@/lib/seo'
import './styles.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#102c46',
}

/**
 * Site-wide defaults. Every page sets its own title, description, canonical URL
 * and social tags via `createMetadata()`; anything a page omits falls back to this.
 */
const defaults = createMetadata(pageSeo.home)

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  description: defaults.description,
  keywords: defaults.keywords,
  openGraph: defaults.openGraph,
  twitter: defaults.twitter,
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="bg-white text-charcoal">
        <JsonLd data={organizationSchema} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
