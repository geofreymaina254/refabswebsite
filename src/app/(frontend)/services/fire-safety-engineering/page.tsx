import type { Metadata } from 'next'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema, createMetadata, faqSchema } from '@/lib/seo'
import { ROUTES } from '@/lib/routes'
import { serviceFaqs } from '@/data/services'
import JsonLd from '@/components/seo/JsonLd'
import { images } from '@/data/images'
import PageHero from '@/components/ui/PageHero'
import FinalCTA from '@/components/ui/FinalCTA'
import ServiceOverview from '@/components/services/ServiceOverview'
import ScopeOfWork from '@/components/services/ScopeOfWork'
import ServiceFaq from '@/components/services/ServiceFaq'

export const metadata: Metadata = createMetadata(pageSeo.serviceDetail)

export default function FireSafetyEngineeringPage() {
  return (
    <>
      <JsonLd data={faqSchema(serviceFaqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: ROUTES.home },
          { name: 'Services', path: ROUTES.services },
          { name: 'Fire Safety Engineering', path: ROUTES.serviceDetail },
        ])}
      />
      <PageHero
        label="Fire safety engineering"
        title="Performance-led strategies for safer, more resilient buildings."
        copy="Evidence-based fire engineering that balances life safety, building performance and operational needs."
        image={images.alarm}
      />
      <ServiceOverview />
      <ScopeOfWork />
      <ServiceFaq />
      <FinalCTA />
    </>
  )
}
