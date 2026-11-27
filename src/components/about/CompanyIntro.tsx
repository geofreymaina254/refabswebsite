import { container, sectionY } from '@/lib/layout'
import SectionHead from '@/components/ui/SectionHead'

export default function CompanyIntro() {
  return (
    <section className={`${container} ${sectionY} grid gap-[100px] md:grid-cols-2`}>
      <div>
        <SectionHead label="Our company" title="A specialist partner for complex fire safety challenges." />
      </div>
      <div>
        <p className="font-display text-[20px] font-medium leading-[1.65] text-[#34434e]">
          REFABS provides fire protection engineering, system delivery and lifecycle services for organisations where
          safety and continuity matter.
        </p>
        <p className="leading-[1.8] text-[#68737b]">
          Our work connects strategic thinking with practical implementation. We collaborate with project teams,
          property owners and operators to create solutions that are coordinated, maintainable and appropriate to each
          building.
        </p>
      </div>
    </section>
  )
}
