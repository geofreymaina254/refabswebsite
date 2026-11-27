'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi'
import { ROUTES } from '@/lib/routes'
import { cn } from '@/lib/cn'
import { icon } from '@/lib/layout'
import { mainNav } from '@/data/navigation'
import ButtonLink from '@/components/ui/ButtonLink'
import Logo from './Logo'

function isActive(pathname: string, href: string) {
  return href === ROUTES.home ? pathname === href : pathname.startsWith(href)
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-100 h-[72px] border-b border-[#dfe4e7] bg-white md:h-[84px]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center gap-[38px] px-5 md:px-6 lg:px-10">
        <Logo />

        {/* Mobile: dropdown panel under the header. Desktop: inline row. */}
        <nav
          className={cn(
            'absolute top-[72px] right-0 left-0 flex-col items-stretch border-b border-[#dce1e4] bg-white px-6 pt-5 pb-[30px]',
            'md:static md:ml-auto md:flex md:flex-row md:items-center md:gap-5 md:border-b-0 md:bg-transparent md:p-0 lg:gap-7',
            open ? 'flex' : 'hidden',
          )}
          aria-label="Main navigation"
        >
          {mainNav.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(pathname, href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                'relative inline-flex items-center whitespace-nowrap border-b border-[#e4e7e9] py-[15px] text-left text-[13px] text-[#3d4850]',
                'md:border-b-0 md:py-[31px]',
                // animated underline
                'after:absolute after:right-full after:bottom-[22px] after:left-0 after:h-0.5 after:bg-orange after:transition-all after:duration-250',
                'hover:after:right-0',
                // active route
                'aria-[current=page]:font-semibold aria-[current=page]:text-navy aria-[current=page]:after:right-0',
              )}
            >
              {label}
              {href === ROUTES.services && <FiChevronDown className="ml-1.5 size-[14px]" aria-hidden="true" />}
            </Link>
          ))}
        </nav>

        <ButtonLink href={ROUTES.quote} className="whitespace-nowrap max-lg:hidden" withArrow>
          Request a consultation
        </ButtonLink>

        <button
          type="button"
          className="ml-auto block text-navy md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? (
            <FiX className={`${icon} size-[26px]`} aria-hidden="true" />
          ) : (
            <FiMenu className={`${icon} size-[26px]`} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  )
}
