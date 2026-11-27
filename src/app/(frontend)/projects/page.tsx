import type { Metadata } from 'next'
import { pageSeo } from '@/data/seo'
import { createMetadata } from '@/lib/seo'
import PageHero from '@/components/ui/PageHero'
import FinalCTA from '@/components/ui/FinalCTA'
import ProjectsGallery from '@/components/projects/ProjectsGallery'

export const metadata: Metadata = createMetadata(pageSeo.projects)

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        label="Our experience"
        title="Protection engineered for places that matter."
        copy="Selected client experience across commercial, hospitality, institutional and industrial settings."
      />
      <ProjectsGallery />
      <FinalCTA />
    </>
  )
}
