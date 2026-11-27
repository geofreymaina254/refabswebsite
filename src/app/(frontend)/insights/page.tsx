import type { Metadata } from 'next'
import { pageSeo } from '@/data/seo'
import { createMetadata } from '@/lib/seo'
import { images } from '@/data/images'
import { container, sectionY } from '@/lib/layout'
import PageHero from '@/components/ui/PageHero'
import FinalCTA from '@/components/ui/FinalCTA'
import FeaturedArticle from '@/components/insights/FeaturedArticle'
import ArticleGrid from '@/components/insights/ArticleGrid'

export const metadata: Metadata = createMetadata(pageSeo.insights)

export default function InsightsPage() {
  return (
    <>
      <PageHero
        label="Insights & resources"
        title="Knowledge for safer buildings."
        copy="Practical perspectives on fire engineering, building safety and system performance."
        image={images.office}
      />
      <section className={`${container} ${sectionY}`}>
        <FeaturedArticle />
        <ArticleGrid />
      </section>
      <FinalCTA />
    </>
  )
}
