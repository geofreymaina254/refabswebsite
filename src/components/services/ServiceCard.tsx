import { ROUTES } from '@/lib/routes'
import { icon } from '@/lib/layout'
import type { Service } from '@/types'
import TextLink from '@/components/ui/TextLink'

interface ServiceCardProps {
  service: Service
  linkLabel: string
  /** Column span on desktop (the 12-col grid uses 5/3/4 · 4/3/5 for a staggered look). */
  desktopSpan: string
}

export default function ServiceCard({ service, linkLabel, desktopSpan }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <article
      className={`group relative col-span-12 min-h-[290px] cursor-pointer overflow-hidden border-r border-b border-[#cfd5d8] bg-warm px-[25px] py-[30px] transition-all duration-250 after:absolute after:-right-[45px] after:-bottom-[45px] after:size-[90px] after:rounded-full after:border after:border-navy/[.09] after:transition-all after:duration-300 hover:-translate-y-1.5 hover:bg-navy hover:text-white hover:after:-right-[70px] hover:after:-bottom-[70px] hover:after:size-[180px] hover:after:border-white/[.125] sm:col-span-6 sm:min-h-[330px] lg:pt-[38px] lg:pr-[35px] lg:pb-[35px] lg:pl-[35px] ${desktopSpan}`}
    >
      <div className="mb-[55px] flex items-start justify-between text-orange">
        <span className="text-[10px] tracking-[.13em]">{service.number}</span>
        <Icon className={`${icon} size-[35px] text-navy transition-colors duration-250 group-hover:text-white`} aria-hidden="true" />
      </div>
      <h3 className="mb-[14px] text-[21px] text-navy transition-colors duration-250 group-hover:text-white">
        {service.title}
      </h3>
      <p className="text-[13px] leading-[1.7] text-[#707b83] transition-colors duration-250 group-hover:text-[#b8c4cc]">
        {service.text}
      </p>
      {/* The link is stretched over the whole card via its ::before, so the card is one click target */}
      <TextLink
        href={ROUTES.serviceDetail}
        className="mt-[18px] before:absolute before:inset-0 group-hover:text-white!"
      >
        {linkLabel}
      </TextLink>
    </article>
  )
}
