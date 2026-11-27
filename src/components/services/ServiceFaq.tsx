import { container, sectionY } from '@/lib/layout'
import { serviceFaqs } from '@/data/services'
import SectionHead from '@/components/ui/SectionHead'
import FaqAccordion from './FaqAccordion'

export default function ServiceFaq() {
  return (
    <section className={`${container} ${sectionY} grid gap-[30px] sm:gap-[100px] md:grid-cols-[.8fr_1.2fr]`}>
      <SectionHead label="Frequently asked questions" title="What clients ask us." />
      <FaqAccordion items={serviceFaqs} />
    </section>
  )
}
