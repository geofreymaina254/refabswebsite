import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { cn } from '@/lib/cn'
import { icon } from '@/lib/layout'

interface TextLinkProps {
  href: string
  /** Extra classes. Defaults to the standard top margin; pass your own to replace it. */
  className?: string
  children: React.ReactNode
}

export default function TextLink({ href, className = 'mt-[26px]', children }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center gap-7 border-b border-[#b8c0c5] pb-[7px] text-xs font-semibold uppercase tracking-[.08em] text-navy hover:border-orange hover:text-orange',
        className,
      )}
    >
      {children}
      <FiArrowRight className={`${icon} size-[18px]`} aria-hidden="true" />
    </Link>
  )
}
