import type { Metadata } from 'next'
import { pageSeo } from '@/data/seo'
import { createMetadata } from '@/lib/seo'
import { images } from '@/data/images'
import { contactHero } from '@/data/contact'
import PageHero from '@/components/ui/PageHero'
import ContactSection from '@/components/contact/ContactSection'

export const metadata: Metadata = createMetadata(pageSeo.contact)

export default function ContactPage() {
  return (
    <>
      <PageHero {...contactHero.contact} image={images.office} />
      <ContactSection variant="contact" />
    </>
  )
}
