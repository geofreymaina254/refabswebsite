import Image from 'next/image'
import { ROUTES } from '@/lib/routes'
import { container } from '@/lib/layout'
import { HERO_IMAGE } from '@/data/images'
import ButtonLink from '@/components/ui/ButtonLink'
import ButtonRow from '@/components/ui/ButtonRow'

const FACTS = [
  { value: '04', label: 'Integrated disciplines' },
  { value: '24/7', label: 'System readiness' },
]

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh_-_72px)] flex-col overflow-hidden bg-navy text-white md:min-h-[calc(100svh_-_84px)]"
    >
      {/* Background photo */}
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover object-[65%_center] md:object-center"
      />

      {/* Overlays: even wash for legibility, a left-to-right fade for the text column,
          and a bottom fade so the facts bar sits on solid ground */}
      <div className="absolute inset-0 -z-20 bg-[#071b2b]/60" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-20 bg-gradient-to-r from-[#071b2b]/85 via-[#071b2b]/40 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-20 bg-gradient-to-t from-[#071b2b]/90 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Main content */}
      <div className={`${container} flex flex-1 flex-col justify-center py-14 sm:py-16 md:py-20`}>
        <p className="mb-6 flex items-center gap-3 text-[13px] font-medium text-[#d5dce1] sm:text-sm md:mb-8">
          <span className="h-0.5 w-8 shrink-0 bg-orange md:w-10" aria-hidden="true" />
          Independent fire protection engineering in East Africa
        </p>

        <h1
          id="hero-heading"
          className="max-w-[15ch] text-balance font-display text-[clamp(2.5rem,7vw+0.5rem,5.75rem)] font-medium leading-[1.04] tracking-[-0.03em] sm:max-w-[18ch] md:max-w-[20ch]"
        >
          <span className="block">Engineering safety.</span>
          <span className="block">Protecting what matters.</span>
        </h1>

        <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-[#d1d8dd] md:mt-8 md:text-lg md:leading-[1.7]">
          Advanced fire protection engineering, intelligent safety systems and reliable building
          services designed to protect people, property and critical infrastructure.
        </p>

        <div className="mt-8 md:mt-10">
          <ButtonRow>
            <ButtonLink href={ROUTES.services}>Explore our services</ButtonLink>
            <ButtonLink href={ROUTES.contact} variant="outline-light">
              Talk to our experts
            </ButtonLink>
          </ButtonRow>
        </div>
      </div>

      {/* Facts bar */}
      <div className="border-t border-white/15 bg-navy/60 backdrop-blur-sm">
        <dl className={`${container} grid grid-cols-2 sm:flex sm:gap-0`}>
          {FACTS.map((fact, i) => (
            <div
              key={fact.label}
              className={`flex flex-col gap-2 py-5 md:py-6 ${
                i === 0
                  ? 'pr-5 sm:pr-12 md:pr-16'
                  : 'border-l border-white/15 pl-5 sm:pl-12 md:pl-16'
              }`}
            >
              <dt className="order-2 text-[13px] text-[#aebbc4] md:text-sm">{fact.label}</dt>
              <dd className="font-display text-2xl font-medium leading-none tracking-[-0.01em] md:text-3xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
