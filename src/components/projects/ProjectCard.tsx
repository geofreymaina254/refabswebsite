import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { ROUTES } from '@/lib/routes'
import { icon } from '@/lib/layout'
import type { Project } from '@/types'

// Placement in the featured grid (desktop): card 1 is tall, card 4 is a full-width banner.
const placement = ['md:row-span-2', '', '', 'md:col-span-full']

interface ProjectCardProps {
  project: Project
  /** Position in the featured grid */
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article
      className={`group relative h-[310px] overflow-hidden after:absolute after:inset-x-0 after:bottom-0 after:h-[42%] after:bg-[#091a29d9] sm:h-[360px] md:h-auto ${placement[index] ?? ''}`}
    >
      <Image
        src={project.image}
        alt="Representative project environment"
        fill
        sizes="(max-width: 800px) 100vw, 60vw"
        className="object-cover transition-all duration-500 group-hover:scale-[1.035]"
      />
      <div className="absolute right-[25px] bottom-[25px] left-[30px] z-2 text-white">
        <span className="text-[10px] uppercase tracking-[.15em] text-[#d6dce1]">
          {project.category}
        </span>
        <h3 className="mt-2 text-2xl">{project.name}</h3>
        <Link
          href={ROUTES.projects}
          aria-label={`View ${project.name}`}
          className="absolute right-0 bottom-0 grid size-[46px] place-items-center border border-white/[.44] text-white"
        >
          <FiArrowRight className={`${icon} size-[22px]`} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
