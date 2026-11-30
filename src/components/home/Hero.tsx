import Image from 'next/image'
import { FiArrowDown, FiPlus } from 'react-icons/fi'
import { ROUTES } from '@/lib/routes'
import { container, icon } from '@/lib/layout'
import { HERO_IMAGE } from '@/data/images'
import ButtonLink from '@/components/ui/ButtonLink'
import ButtonRow from '@/components/ui/ButtonRow'

export default function Hero() {
  return (
    <section className="relative h-[calc(100svh_-_72px)] min-h-[690px] overflow-hidden bg-navy text-white sm:min-h-[660px] md:h-[calc(100vh_-_84px)] md:min-h-[670px]">
      {/* Background photo + dark wash */}
      <div className="absolute inset-0 after:absolute after:inset-0 after:bg-[#071b2b] after:opacity-[.68]">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center] md:object-center"
        />
      </div>

      {/* Decorative column guides */}
      <div
        className="pointer-events-none absolute inset-0 m-auto w-[calc(100%_-_40px)] border-x border-white/[.11] before:absolute before:inset-y-0 before:left-[33.333%] before:w-px before:bg-white/[.11] after:absolute after:inset-y-0 after:left-[66.666%] after:w-px after:bg-white/[.11] md:w-[min(1280px,calc(100%_-_64px))]"
        aria-hidden="true"
      />

      <div className={`${container} relative flex h-full flex-col justify-center pb-5`}>
        <div className="absolute inset-x-0 top-[22px] flex justify-between text-[9px] font-medium uppercase leading-none tracking-[.18em] text-white/50 sm:top-[34px]">
          <span>REF / 001</span>
          <span>35.6762° E</span>
        </div>

        <p className="mb-[27px] max-w-[280px] text-[8px] font-semibold uppercase tracking-[.18em] text-[#d5dce1] sm:max-w-none sm:text-[11px]">
          Independent fire protection engineering • East Africa
        </p>
        <h1 className="mb-[30px] max-w-[950px] text-[42px] font-medium leading-[.88] tracking-[-.06em] sm:text-[49px] md:text-[length:clamp(58px,6.2vw,96px)]">
          Engineering
          <br />
          safety.{' '}
          <em className="font-normal not-italic text-[#c8d0d6]">
            Protecting
            <br />
            what matters.
          </em>
        </h1>
        <p className="mb-[38px] max-w-[520px] border-l-2 border-orange pl-[15px] text-[14px] leading-[1.75] text-[#d1d8dd] sm:pl-5 md:max-w-[590px] md:pl-[82px] md:text-[15px]">
          Advanced fire protection engineering, intelligent safety systems and reliable building
          services designed to protect people, property and critical infrastructure.
        </p>
        <ButtonRow>
          <ButtonLink href={ROUTES.services} withArrow>
            Explore our services
          </ButtonLink>
          <ButtonLink href={ROUTES.contact} variant="outline-light">
            Talk to our experts
          </ButtonLink>
        </ButtonRow>
      </div>

      {/* Floating systems card (desktop only) */}
      <aside className="absolute top-[150px] right-[7vw] hidden w-[230px] border border-white/[.26] bg-navy/91 p-7 text-white backdrop-blur-[8px] md:block">
        <div className="absolute top-2 right-3 text-xl text-orange">
          <FiPlus className={`${icon} size-[14px]`} aria-hidden="true" />
        </div>
        <span className="text-[9px] uppercase tracking-[.15em] text-[#9fafba]">
          Systems overview
        </span>
        <b className="mt-[22px] mb-[38px] block font-display text-[23px] font-medium leading-[1.25]">
          Life safety,
          <br />
          engineered.
        </b>
        <div className="mt-[13px] flex items-center gap-[11px] border-t border-white/[.22] pt-[13px]">
          <i className="size-1.5 bg-orange" />
          <p className="text-[9px] uppercase tracking-[.08em] text-[#aebbc4]">
            <strong className="mr-[5px] text-[13px] text-white">04</strong> integrated disciplines
          </p>
        </div>
        <div className="mt-[13px] flex items-center gap-[11px] border-t border-white/[.22] pt-[13px]">
          <i className="size-1.5 bg-orange" />
          <p className="text-[9px] uppercase tracking-[.08em] text-[#aebbc4]">
            <strong className="mr-[5px] text-[13px] text-white">24/7</strong> system readiness
          </p>
        </div>
      </aside>

      {/* Vertical caption on the right edge (desktop only) */}
      <div className="absolute top-1/2 right-0 hidden w-[260px] origin-[100%_0] items-center gap-[13px] text-[10px] uppercase tracking-[.15em] [transform:rotate(90deg)_translateX(50%)] md:flex">
        <span className="text-orange">01</span>
        <i className="h-px w-[55px] bg-white/[.38]" />
        <span>Safety by design</span>
      </div>

      <div className="absolute bottom-8 left-5 hidden text-[10px] uppercase tracking-[.16em] text-[#b8c0c6] sm:block md:left-[calc((100%_-_min(1280px,calc(100%_-_64px)))/2)]">
        Scroll to explore{' '}
        <span className="ml-[14px] text-orange">
          <FiArrowDown className={`${icon} inline-block size-3 align-[-1px]`} aria-hidden="true" />
        </span>
      </div>
    </section>
  )
}
