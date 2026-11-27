import type { Metadata } from 'next'
import { pageSeo } from '@/data/seo'
import { createMetadata } from '@/lib/seo'
import { images } from '@/data/images'
import PageHero from '@/components/ui/PageHero'
import FinalCTA from '@/components/ui/FinalCTA'
import DivisionGrid from '@/components/services/DivisionGrid'
import CapabilitiesSection from '@/components/services/CapabilitiesSection'

export const metadata: Metadata = createMetadata(pageSeo.services)

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Our services"
        title="Integrated expertise across the fire safety lifecycle."
        copy="From strategic engineering to dependable maintenance, REFABS brings every discipline together."
        image={images.systems}
      />
      <DivisionGrid />
      <CapabilitiesSection />
      <FinalCTA />
    </>
  )
}
