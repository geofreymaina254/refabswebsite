import type { ContactVariant } from '@/data/contact'
import { container, sectionY } from '@/lib/layout'
import ContactInfo from './ContactInfo'
import EnquiryForm from './EnquiryForm'

export default function ContactSection({ variant }: { variant: ContactVariant }) {
  return (
    <section
      className={`${container} ${sectionY} grid gap-[45px] sm:gap-[60px] md:grid-cols-[.8fr_1.2fr] md:gap-[55px] lg:gap-[100px]`}
    >
      <ContactInfo />
      <EnquiryForm variant={variant} />
    </section>
  )
}
