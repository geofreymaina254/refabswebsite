import type { Metadata } from 'next'
import { pageSeo } from '@/data/seo'
import { createMetadata } from '@/lib/seo'
import PageHero from '@/components/ui/PageHero'
import FinalCTA from '@/components/ui/FinalCTA'
import CompanyIntro from '@/components/about/CompanyIntro'
import MissionVision from '@/components/about/MissionVision'
import Process from '@/components/about/Process'
import Industries from '@/components/about/Industries'

export const metadata: Metadata = createMetadata(pageSeo.about)

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About REFABS"
        title="Built on technical clarity. Driven by responsibility."
        copy="We engineer safer buildings through specialist knowledge, disciplined delivery and enduring partnerships."
      />
      <CompanyIntro />
      <MissionVision />
      <Process />
      <Industries />
      <FinalCTA />
    </>
  )
}
