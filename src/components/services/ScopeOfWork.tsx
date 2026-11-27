import { container, sectionY } from '@/lib/layout'
import { serviceScope } from '@/data/services'
import SectionHead from '@/components/ui/SectionHead'

export default function ScopeOfWork() {
  return (
    <section className={`bg-navy ${sectionY}`}>
      <div className={container}>
        <SectionHead light label="Scope of work" title="Technical capability from analysis to approval." />
        <div className="mt-[45px] grid grid-cols-1 sm:grid-cols-2">
          {serviceScope.map((item, i) => (
            <div
              key={item}
              className="border-b border-white/[.145] py-[23px] font-display text-[15px] font-medium leading-[normal] text-white sm:odd:mr-[50px]"
            >
              <span className="mr-[25px] font-sans text-[10px] font-normal leading-[normal] text-orange">
                {String(i + 1).padStart(2, '0')}
              </span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
