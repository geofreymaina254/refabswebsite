import { ROUTES } from '@/lib/routes'
import { container } from '@/lib/layout'
import ButtonLink from './ButtonLink'
import ButtonRow from './ButtonRow'
import Eyebrow from './Eyebrow'

export default function FinalCTA() {
  return (
    <section className="bg-navy py-[90px] text-white">
      <div className={`${container} flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between`}>
        <div>
          <Eyebrow light>Start a conversation</Eyebrow>
          <h2 className="mb-4 text-[length:clamp(38px,4vw,56px)] font-medium tracking-[-.03em]">
            Let’s build a safer environment.
          </h2>
          <p className="max-w-[620px] leading-[1.7] text-[#bdc7ce]">
            Partner with REFABS for dependable fire protection engineering and building safety solutions.
          </p>
        </div>
        <ButtonRow>
          <ButtonLink href={ROUTES.quote} withArrow>
            Request a consultation
          </ButtonLink>
          <ButtonLink href={ROUTES.contact} variant="outline-light">
            Contact our team
          </ButtonLink>
        </ButtonRow>
      </div>
    </section>
  )
}
