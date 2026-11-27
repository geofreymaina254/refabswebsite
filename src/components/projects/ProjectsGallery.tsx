'use client'

import { useState } from 'react'
import { cn } from '@/lib/cn'
import { container, sectionY } from '@/lib/layout'
import { projectFilters, projects } from '@/data/projects'
import PortfolioCard from './PortfolioCard'

export default function ProjectsGallery() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>('All')
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section className={`${container} ${sectionY}`}>
      <div className="mb-[50px] flex flex-col items-start gap-[15px] border-b border-[#d0d6d9] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-[11px] uppercase tracking-[.13em] text-[#7b858c]">Filter by sector</span>
        <div className="flex w-full overflow-x-auto sm:block sm:w-auto sm:overflow-visible">
          {projectFilters.map((item) => (
            <button
              key={item}
              type="button"
              className={cn(
                'px-[13px] py-2 text-xs',
                filter === item ? 'bg-navy text-white' : 'text-[#66727a]',
              )}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-[55px] sm:grid-cols-2">
        {filtered.map((project) => (
          <PortfolioCard key={project.name} project={project} />
        ))}
      </div>

      <p className="mt-[60px] border-t border-[#d8dde0] pt-5 text-[11px] text-[#879198]">
        Project imagery is representative. Scope details are shared only where verified and approved for publication.
      </p>
    </section>
  )
}
