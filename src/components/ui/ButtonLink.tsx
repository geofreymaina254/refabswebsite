import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { icon } from '@/lib/layout'
import { buttonClass, type ButtonVariant } from './button-styles'

interface ButtonLinkProps {
  href: string
  variant?: ButtonVariant
  /** Show the trailing arrow icon */
  withArrow?: boolean
  className?: string
  children: React.ReactNode
}

export default function ButtonLink({
  href,
  variant = 'orange',
  withArrow = false,
  className,
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
      {withArrow && <FiArrowRight className={`${icon} size-[18px]`} aria-hidden="true" />}
    </Link>
  )
}
