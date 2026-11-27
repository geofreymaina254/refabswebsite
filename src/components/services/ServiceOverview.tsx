import { ROUTES } from '@/lib/routes'
import { container, sectionY } from '@/lib/layout'
import SectionHead from '@/components/ui/SectionHead'
import ButtonLink from '@/components/ui/ButtonLink'

export default function ServiceOverview() {
  return (
    <section className={`${container} ${sectionY} grid gap-[100px] md:grid-cols-2`}>
      <div>
        <SectionHead label="Service overview" title="Clarity for complex fire safety decisions." />
      </div>
      <div>
        <p className="font-display text-[20px] font-medium leading-[1.65] text-[#34434e]">
          Our engineering team develops practical strategies for buildings where prescriptive guidance alone may not
          address the full design challenge.
        </p>
        <p className="leading-[1.8] text-[#68737b]">
          We assess the building as a complete system—its use, occupants, structure, services and emergency
          response—to shape a robust and coordinated fire safety approach.
        </p>
        <ButtonLink href={ROUTES.quote} variant="navy" withArrow>
          Discuss your project
        </ButtonLink>
      </div>
    </section>
  )
}
