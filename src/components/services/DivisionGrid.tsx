import { ROUTES } from '@/lib/routes'
import { container, sectionY } from '@/lib/layout'
import { serviceDivisions } from '@/data/services'
import SectionHead from '@/components/ui/SectionHead'
import TextLink from '@/components/ui/TextLink'

export default function DivisionGrid() {
  return (
    <section className={`${container} ${sectionY}`}>
      <SectionHead label="Three core divisions" title="One accountable technical partner." />
      <div className="mt-[60px] grid grid-cols-1 md:grid-cols-3">
        {serviceDivisions.map(({ number, title, items }) => (
          <article key={number} className="-mr-px -mb-px border border-[#d2d8db] px-[45px] pt-[45px] pb-10 md:mb-0">
            <b className="text-[11px] font-medium leading-[normal] text-orange">{number}</b>
            <h2 className="mt-[50px] mb-[25px] text-[25px] leading-[1.3] text-navy">{title}</h2>
            <ul>
              {items.map((item) => (
                <li key={item} className="border-b border-[#e1e5e7] py-[11px] text-[13px] text-[#66727a]">
                  {item}
                </li>
              ))}
            </ul>
            <TextLink href={ROUTES.serviceDetail}>View capabilities</TextLink>
          </article>
        ))}
      </div>
    </section>
  )
}
