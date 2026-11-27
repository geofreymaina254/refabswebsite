import Link from 'next/link'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { icon } from '@/lib/layout'
import { site } from '@/data/site'
import SectionHead from '@/components/ui/SectionHead'

const itemClass = 'flex gap-[18px] border-b border-[#d7dcdf] py-[18px] text-navy'
const iconClass = `${icon} size-[19px] text-orange`
const valueClass = 'font-display text-[14px] font-medium leading-[normal]'
const labelClass = 'mb-1.5 block text-[9px] font-normal uppercase leading-[normal] tracking-[.13em] text-[#7d878d]'

export default function ContactInfo() {
  return (
    <aside>
      <SectionHead label="Get in touch" title="Technical support starts with a clear conversation." />
      <p className="leading-[1.7] text-[#6b767d]">
        For project enquiries, service support or product guidance, contact the REFABS team.
      </p>

      <div className="my-[35px]">
        <Link href={site.phoneHref} className={itemClass}>
          <FiPhone className={iconClass} aria-hidden="true" />
          <span className={valueClass}>
            <small className={labelClass}>Telephone</small>
            {site.phone}
          </span>
        </Link>
        <Link href={site.emailHref} className={itemClass}>
          <FiMail className={iconClass} aria-hidden="true" />
          <span className={valueClass}>
            <small className={labelClass}>Email</small>
            {site.email}
          </span>
        </Link>
        <div className={itemClass}>
          <FiMapPin className={iconClass} aria-hidden="true" />
          <span className={valueClass}>
            <small className={labelClass}>Office</small>
            {site.addressLines.join(', ')}
          </span>
        </div>
      </div>

      <div className="relative h-[190px] overflow-hidden bg-navy p-[30px] text-white after:absolute after:top-5 after:right-7 after:text-[28px] after:text-orange after:content-['+']">
        <span className="font-display text-[13px] font-semibold leading-[normal] text-orange">{site.name}</span>
        <p className="mt-[55px] text-[13px] leading-[1.7]">
          {site.addressLines[0]}
          <br />
          {site.addressLines[1]}
        </p>
      </div>
    </aside>
  )
}
