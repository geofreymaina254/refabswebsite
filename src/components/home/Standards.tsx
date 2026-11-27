import { container } from '@/lib/layout'
import { standards } from '@/data/home'
import Eyebrow from '@/components/ui/Eyebrow'

export default function Standards() {
  return (
    <section className="border-t border-[#dce1e4] py-[55px]">
      <div
        className={`${container} grid grid-cols-1 items-center gap-[30px] sm:grid-cols-2 md:grid-cols-[2fr_repeat(3,1fr)] md:gap-0`}
      >
        <div className="sm:col-span-2 md:col-span-1">
          <Eyebrow className="mb-3">Technical alignment</Eyebrow>
          <h3 className="text-[21px] text-navy">Designed with recognised standards in view.</h3>
        </div>
        {standards.map((name) => (
          <div
            key={name}
            className="border-t border-[#d5dadd] py-[13px] pr-[35px] pl-0 sm:border-t-0 sm:border-l sm:pl-[35px]"
          >
            <b className="block font-display text-[23px] font-semibold leading-[normal] text-navy">{name}</b>
            <small className="mt-1.5 block text-[9px] uppercase tracking-[.1em] text-[#818b92]">
              Technical framework
            </small>
          </div>
        ))}
      </div>
    </section>
  )
}
