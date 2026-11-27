import { container, sectionY } from '@/lib/layout'
import SectionHead from '@/components/ui/SectionHead'
import ServiceGrid from './ServiceGrid'

export default function CapabilitiesSection() {
  return (
    <section className={`bg-warm ${sectionY}`}>
      <div className={container}>
        <SectionHead
          split
          label="Capabilities"
          title="Specialist services, engineered around your building."
        />
        <ServiceGrid linkLabel="Service details" />
      </div>
    </section>
  )
}
