import Link from 'next/link'
import { ROUTES } from '@/lib/routes'
import { site } from '@/data/site'
import { cn } from '@/lib/cn'
import Image from 'next/image'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href={ROUTES.home}
      className={cn(
        'flex min-w-0 items-center gap-3 text-left md:min-w-[230px]',
        light ? 'text-white' : 'text-navy',
      )}
      aria-label={`${site.name} home`}
    >
      <Image
        src="/images/logo/logo.png"
        alt={`${site.name} logo`}
        width={100}
        height={100}
        className="w-16 md:w-24"
      />
    </Link>
  )
}
