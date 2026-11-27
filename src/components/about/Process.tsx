import { container, sectionY } from '@/lib/layout'
import { processSteps } from '@/data/about'
import SectionHead from '@/components/ui/SectionHead'

export default function Process() {
  return (
    <section className={`${container} ${sectionY}`}>
      <SectionHead label="Our approach" title="From risk to reliable performance." />
      <div className="mt-[55px] grid grid-cols-1 border-t border-[#cdd3d6] sm:grid-cols-2 md:grid-cols-4">
        {processSteps.map(({ number, title, text }) => (
          <article key={number} className="pt-[30px] pr-[30px]">
            <b className="text-[10px] font-medium leading-[normal] text-orange">{number}</b>
            <h3 className="mt-[45px] mb-3 text-[20px] text-navy">{title}</h3>
            <p className="text-[13px] leading-[1.7] text-[#707b83]">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
