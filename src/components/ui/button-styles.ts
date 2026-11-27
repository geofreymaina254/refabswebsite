import { cn } from '@/lib/cn'

export type ButtonVariant = 'orange' | 'navy' | 'outline-light'

const base =
  'inline-flex min-h-[50px] items-center justify-center gap-[18px] border border-transparent px-[22px] text-[11px] font-semibold uppercase tracking-[.08em] transition-all duration-200'

const variants: Record<ButtonVariant, string> = {
  orange: 'bg-orange text-white hover:bg-orange-dark',
  navy: 'mt-[26px] bg-navy text-white hover:bg-navy-dark',
  'outline-light': 'border-white/50 bg-transparent text-white hover:bg-white hover:text-navy',
}

/** Class string shared by <ButtonLink> and real <button> elements. */
export function buttonClass(variant: ButtonVariant = 'orange', className?: string) {
  return cn(base, variants[variant], className)
}
