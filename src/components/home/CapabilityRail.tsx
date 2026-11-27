import { capabilities } from '@/data/home'

export default function CapabilityRail() {
  return (
    <section
      className="flex h-[66px] overflow-hidden bg-orange text-white sm:h-[74px] md:h-[86px]"
      aria-label="Core capabilities"
    >
      <div className="hidden w-1/5 min-w-[220px] items-center bg-navy pl-[max(32px,calc((100vw_-_1280px)/2))] text-[9px] uppercase tracking-[.16em] md:flex">
        Integrated expertise
      </div>
      <div className="flex flex-1 items-stretch overflow-hidden">
        {capabilities.map((item, i) => (
          <span
            key={item}
            className="flex min-w-[180px] flex-1 items-center gap-[18px] border-r border-white/[.27] px-[18px] font-display text-xs font-medium leading-[normal] whitespace-nowrap sm:min-w-[200px] sm:px-[25px] md:min-w-[210px]"
          >
            <b className="text-[9px] font-medium leading-[normal] text-[#6a2b0b]">0{i + 1}</b>
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}
