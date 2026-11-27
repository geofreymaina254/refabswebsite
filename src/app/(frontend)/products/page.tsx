import type { Metadata } from 'next'
import { pageSeo } from '@/data/seo'
import { createMetadata } from '@/lib/seo'
import { images } from '@/data/images'
import PageHero from '@/components/ui/PageHero'
import FinalCTA from '@/components/ui/FinalCTA'
import ProductCatalog from '@/components/products/ProductCatalog'

export const metadata: Metadata = createMetadata(pageSeo.products)

export default function ProductsPage() {
  return (
    <>
      <PageHero
        label="Products & equipment"
        title="Professional equipment. Properly specified."
        copy="A curated range of fire protection systems and equipment supported by technical guidance."
        image={images.industrial}
      />
      <ProductCatalog />
      <FinalCTA />
    </>
  )
}
