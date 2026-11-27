import Image from 'next/image'
import type { Project } from '@/types'

export default function PortfolioCard({ project }: { project: Project }) {
  return (
    <article className="group">
      <div className="relative mb-5 h-[270px] overflow-hidden sm:h-[300px] md:h-[360px]">
        <Image
          src={project.image}
          alt="Representative project environment"
          fill
          sizes="(max-width: 800px) 100vw, 640px"
          className="object-cover transition-all duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <span className="text-[10px] uppercase tracking-[.14em] text-orange">{project.category}</span>
      <h2 className="my-2 text-2xl text-navy">{project.name}</h2>
      <p className="text-xs text-[#7c868c]">REFABS client experience</p>
    </article>
  )
}
