import { container, sectionY } from '@/lib/layout'
import { whyRefabs } from '@/data/home'
import SectionHead from '@/components/ui/SectionHead'

export default function WhyRefabs() {
  return (
    <section className={`bg-warm ${sectionY}`}>
      <div className={container}>
        <SectionHead label="Why REFABS" title="Technical expertise. Proven reliability." />
        <div className="mt-[60px] grid grid-cols-1 border-t border-[#ccd2d5] sm:grid-cols-2 md:grid-cols-4">
          {whyRefabs.map(({ number, title, text }) => (
            <article
              key={number}
              className="mr-[35px] border-b border-[#d0d6d9] pt-[38px] pr-[30px] pb-5 sm:border-b-0"
            >
              <span className="text-[10px] text-orange">{number}</span>
              <h3 className="mt-[50px] mb-[14px] text-lg text-navy">{title}</h3>
              <p className="text-[13px] leading-[1.7] text-[#6c777e]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
