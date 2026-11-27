import Image from 'next/image'
import { ROUTES } from '@/lib/routes'
import { container, sectionY } from '@/lib/layout'
import { images } from '@/data/images'
import SectionHead from '@/components/ui/SectionHead'
import TextLink from '@/components/ui/TextLink'

export default function Intro() {
  return (
    <section
      className={`${container} ${sectionY} grid items-center gap-[55px] md:grid-cols-[1.05fr_.95fr] lg:gap-[100px]`}
    >
      <div className="relative h-[390px] pb-6 pl-3 before:absolute before:bottom-0 before:left-0 before:-z-10 before:h-[70%] before:w-3/5 before:bg-navy sm:h-[480px] sm:pl-6 md:h-[590px]">
        <div className="relative size-full">
          <Image
            src={images.engineer}
            alt="Engineer reviewing building systems"
            fill
            sizes="(max-width: 800px) 100vw, 600px"
            className="object-cover"
          />
        </div>
        <div className="absolute -right-1.5 bottom-0 w-[220px] border-t-[3px] border-orange bg-white px-7 py-[25px] shadow-[0_14px_30px_#1d2b3618] sm:-right-7 sm:w-[260px]">
          <b className="mb-1.5 block font-display text-[15px] font-semibold leading-[normal]">Engineering-led</b>
          <span className="block text-[11px] text-[#69747d]">Solutions designed around real risk</span>
        </div>
      </div>

      <div>
        <SectionHead label="Who we are" title="Engineering confidence through intelligent fire protection." />
        <p className="font-display text-[20px] font-medium leading-[1.65] text-[#34434e]">
          REFABS is a specialist fire protection engineering and building safety company delivering integrated solutions
          for complex, high-value environments.
        </p>
        <p className="leading-[1.8] text-[#69747d]">
          From initial strategy and system design to installation, testing and long-term maintenance, we bring technical
          clarity to every stage of the fire safety lifecycle.
        </p>
        <TextLink href={ROUTES.about}>Discover REFABS</TextLink>
      </div>
    </section>
  )
}
