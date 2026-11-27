import Link from 'next/link'
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa'
import { ROUTES } from '@/lib/routes'
import { container } from '@/lib/layout'
import { site } from '@/data/site'
import { footerCompanyNav } from '@/data/navigation'
import { services } from '@/data/services'
import Logo from './Logo'

const columnHeading = 'mb-6 text-[11px] font-semibold uppercase leading-[normal] tracking-[.15em] text-[#7f919e]'
const footerLink = 'text-left text-xs leading-[1.6] text-[#bdc6cc] hover:text-white'
const socialLink = 'grid size-[35px] place-items-center border border-white/[.27] text-xs text-white'

export default function Footer() {
  return (
    <footer className="bg-[#091e30] pt-[75px] text-white">
      <div
        className={`${container} grid grid-cols-2 gap-[35px] pb-[65px] sm:grid-cols-[1.5fr_1fr_1fr] md:grid-cols-[2fr_1fr_1.3fr_1.2fr] lg:gap-[70px]`}
      >
        <div className="col-span-full sm:col-span-1">
          <Logo light />
          <p className="my-[26px] max-w-[320px] text-[13px] leading-[1.7] text-[#9dacb7]">
            Reliable fire protection engineering and building safety solutions for complex environments.
          </p>
          <div className="flex gap-2">
            <Link href={site.socials.linkedin} className={socialLink} aria-label="LinkedIn">
              <FaLinkedinIn className="size-[14px] shrink-0" aria-hidden="true" />
            </Link>
            <Link href={site.socials.facebook} className={socialLink} aria-label="Facebook">
              <FaFacebookF className="size-[14px] shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3">
          <h4 className={columnHeading}>Company</h4>
          {footerCompanyNav.map(({ label, href }) => (
            <Link key={href} href={href} className={footerLink}>
              {label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start gap-3">
          <h4 className={columnHeading}>Services</h4>
          {services.slice(0, 4).map((service) => (
            <Link key={service.title} href={ROUTES.serviceDetail} className={footerLink}>
              {service.title}
            </Link>
          ))}
        </div>

        <div className="col-span-full flex flex-col items-start gap-3 md:col-span-1">
          <h4 className={columnHeading}>Contact</h4>
          <Link href={site.phoneHref} className={footerLink}>
            {site.phone}
          </Link>
          <Link href={site.emailHref} className={footerLink}>
            {site.email}
          </Link>
          <p className="text-left text-xs leading-[1.6] text-[#bdc6cc]">
            {site.addressLines[0]}
            <br />
            {site.addressLines[1]}
          </p>
        </div>
      </div>

      <div
        className={`${container} flex flex-col gap-[10px] border-t border-white/[.12] py-[23px] text-[10px] text-[#788b98] sm:flex-row sm:justify-between`}
      >
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <span>Privacy policy &nbsp;&nbsp; Terms of use</span>
      </div>
    </footer>
  )
}
