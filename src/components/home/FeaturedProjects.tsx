import { ROUTES } from '@/lib/routes'
import { container, sectionY } from '@/lib/layout'
import { projects } from '@/data/projects'
import SectionHead from '@/components/ui/SectionHead'
import SectionNumber from '@/components/ui/SectionNumber'
import TextLink from '@/components/ui/TextLink'
import ProjectCard from '@/components/projects/ProjectCard'

export default function FeaturedProjects() {
  return (
    <section className={`${container} ${sectionY}`}>
      <SectionNumber number="04" label="EXPERIENCE" />
      <SectionHead
        className="mb-[60px]"
        label="Selected experience"
        title="Trusted to protect critical infrastructure."
        copy="Experience supporting respected organisations across hospitality, commercial, institutional and industrial environments."
      />

      {/*
        Desktop layout: card 1 is tall on the left, cards 2-3 stack on the right,
        card 4 is a full-width banner underneath. Rows are explicit so next/image
        `fill` cards never collapse.
      */}
      <div className="grid grid-cols-1 gap-4 md:auto-rows-[380px] md:grid-cols-[1.2fr_.8fr] md:grid-rows-[repeat(2,372px)]">
        {projects.slice(0, 4).map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>

      <div className="text-right">
        <TextLink href={ROUTES.projects}>View all experience</TextLink>
      </div>
    </section>
  )
}
