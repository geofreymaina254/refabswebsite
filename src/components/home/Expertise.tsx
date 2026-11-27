import Image from 'next/image'
import { ROUTES } from '@/lib/routes'
import { images } from '@/data/images'
import { specialistCapabilities } from '@/data/home'
import SectionHead from '@/components/ui/SectionHead'
import ButtonLink from '@/components/ui/ButtonLink'

export default function Expertise() {
  return (
    <section className="grid min-h-[760px] bg-navy text-white md:grid-cols-2">
      <div className="relative h-[320px] overflow-hidden sm:h-[430px] md:h-auto">
        <Image
          src={images.systems}
          alt="Technical fire protection installation"
          fill
          sizes="(max-width: 800px) 100vw, 50vw"
          className="object-cover opacity-80 saturate-[.65]"
        />
        {/* Blueprint frame with a crosshair */}
        <div className="absolute inset-7 border border-white/[.23] before:absolute before:top-1/2 before:h-px before:w-full before:bg-white/[.23] after:absolute after:left-1/2 after:h-full after:w-px after:bg-white/[.23]" />
      </div>

      <div className="flex flex-col justify-center px-[25px] py-[65px] sm:px-[50px] sm:py-[70px] lg:px-[clamp(50px,8vw,130px)] lg:py-[100px]">
        <SectionHead light label="Specialist capability" title="Beyond conventional fire protection." />
        <p className="leading-[1.75] text-[#b8c4cc]">
          We apply advanced engineering analysis to understand how fire, smoke and people interact within the built
          environment.
        </p>
        <ul className="mt-6 mb-[38px] border-t border-white/[.15]">
          {specialistCapabilities.map((item, i) => (
            <li
              key={item}
              className="border-b border-white/[.15] py-[14px] font-display text-[14px] font-medium leading-[normal]"
            >
              <span className="mr-[22px] font-sans text-[10px] font-normal leading-[normal] text-orange">0{i + 1}</span>
              {item}
            </li>
          ))}
        </ul>
        <ButtonLink href={ROUTES.serviceDetail} withArrow>
          Explore engineering capabilities
        </ButtonLink>
      </div>
    </section>
  )
}
