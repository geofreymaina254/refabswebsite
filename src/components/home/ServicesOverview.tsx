import { container, sectionY } from '@/lib/layout'
import SectionHead from '@/components/ui/SectionHead'
import SectionNumber from '@/components/ui/SectionNumber'
import ServiceGrid from '@/components/services/ServiceGrid'

export default function ServicesOverview() {
  return (
    <section className={`bg-warm ${sectionY}`}>
      <div className={container}>
        <SectionNumber number="02" label="CAPABILITIES" />
        <SectionHead
          split
          label="What we do"
          title="Comprehensive fire protection solutions."
          copy="One technical partner across engineering, systems delivery and lifecycle care."
        />
        <ServiceGrid linkLabel="Explore service" />
      </div>
    </section>
  )
}
