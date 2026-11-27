import { cn } from '@/lib/cn'

interface EyebrowProps {
  light?: boolean
  /** Extra classes. Defaults to the standard bottom margin; pass your own to replace it. */
  className?: string
  children: React.ReactNode
}

export default function Eyebrow({ light = false, className = 'mb-[22px]', children }: EyebrowProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.18em]',
        light ? 'text-[#ff9b63]' : 'text-orange',
        className,
      )}
    >
      <span className="h-px w-[30px] bg-current" />
      {children}
    </p>
  )
}
