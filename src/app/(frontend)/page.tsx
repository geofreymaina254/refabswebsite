import type { Metadata } from 'next'
import { pageSeo } from '@/data/seo'
import { createMetadata } from '@/lib/seo'
import Hero from '@/components/home/Hero'
import CapabilityRail from '@/components/home/CapabilityRail'
import Intro from '@/components/home/Intro'
import ServicesOverview from '@/components/home/ServicesOverview'
import Expertise from '@/components/home/Expertise'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import WhyRefabs from '@/components/home/WhyRefabs'
import Standards from '@/components/home/Standards'
import FinalCTA from '@/components/ui/FinalCTA'

export const metadata: Metadata = createMetadata(pageSeo.home)

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityRail />
      <Intro />
      <ServicesOverview />
      <Expertise />
      <FeaturedProjects />
      <WhyRefabs />
      <Standards />
      <FinalCTA />
    </>
  )
}
