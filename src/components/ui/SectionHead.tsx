import { cn } from '@/lib/cn'
import Eyebrow from './Eyebrow'

interface SectionHeadProps {
  label: string
  title: string
  copy?: string
  light?: boolean
  /** Title on the left, supporting copy pushed to the right (stacks on small screens). */
  split?: boolean
  className?: string
}

export default function SectionHead({ label, title, copy, light = false, split = false, className }: SectionHeadProps) {
  return (
    <div className={cn(split && 'mb-[60px] md:flex md:items-end md:justify-between md:gap-10', className)}>
      <div>
        <Eyebrow light={light}>{label}</Eyebrow>
        <h2
          className={cn(
            'mb-[22px] max-w-[820px] text-[34px] font-medium leading-[1.13] tracking-[-.035em] sm:text-[length:clamp(36px,4vw,56px)]',
            light ? 'text-white' : 'text-navy',
          )}
        >
          {title}
        </h2>
      </div>
      {copy && <p className={cn('max-w-[560px] text-[15px] leading-[1.7] text-[#68737b]', split && 'ml-auto')}>{copy}</p>}
    </div>
  )
}
