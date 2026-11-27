import { FiArrowRight } from 'react-icons/fi'
import { container, icon, sectionY } from '@/lib/layout'
import { industries } from '@/data/about'
import SectionHead from '@/components/ui/SectionHead'

export default function Industries() {
  return (
    <section className={`bg-warm ${sectionY}`}>
      <div className={container}>
        <SectionHead label="Industries served" title="Expertise across demanding environments." />
        <div className="mt-[50px] grid grid-cols-1 border-t border-[#ccd3d7] sm:grid-cols-2">
          {industries.map((industry) => (
            <div
              key={industry}
              className="flex items-center justify-between border-b border-[#ccd3d7] px-2 py-[25px] font-display text-[17px] font-medium leading-[normal] text-navy sm:odd:mr-10"
            >
              {industry}
              <FiArrowRight className={`${icon} size-[18px] text-orange`} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
