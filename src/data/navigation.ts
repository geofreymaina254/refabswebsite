import { ROUTES } from '@/lib/routes'
import type { NavItem } from '@/types'

export const mainNav: NavItem[] = [
  { label: 'Home', href: ROUTES.home },
  { label: 'About Us', href: ROUTES.about },
  { label: 'Services', href: ROUTES.services },
  { label: 'Projects', href: ROUTES.projects },
  { label: 'Products', href: ROUTES.products },
  { label: 'Contact', href: ROUTES.contact },
]

export const footerCompanyNav: NavItem[] = [
  { label: 'About us', href: ROUTES.about },
  { label: 'Our experience', href: ROUTES.projects },
  { label: 'Contact', href: ROUTES.contact },
]
