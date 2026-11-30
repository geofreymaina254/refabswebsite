import type { CSSProperties } from 'react'
import { capabilities } from '@/data/home'

// Four copies of the list: the track slides left by exactly half its width (two copies)
// and restarts, which is seamless. Four copies keeps the rail full on very wide screens.
const COPIES = 4
// Seconds per item, so the scroll speed stays the same however many capabilities there are
const SECONDS_PER_ITEM = 6

export default function CapabilityRail() {
  const style = {
    '--marquee-duration': `${capabilities.length * SECONDS_PER_ITEM * (COPIES / 2)}s`,
  } as CSSProperties

  return (
    <section
      className="flex h-[66px] overflow-hidden bg-orange text-white sm:h-[74px] md:h-[86px]"
      aria-label="Core capabilities"
    >
      <div className="relative z-10 hidden w-1/5 min-w-[220px] items-center bg-navy pl-[max(32px,calc((100vw_-_1280px)/2))] text-[9px] uppercase tracking-[.16em] md:flex">
        Integrated expertise
      </div>

      {/* Viewport: fades the edges, scrolls by hand if the visitor prefers reduced motion */}
      <div className="flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <div className="marquee-track flex h-full w-max" style={style}>
          {Array.from({ length: COPIES }, (_, copy) => (
            <ul
              key={copy}
              className="flex shrink-0 items-stretch"
              // Only the first copy is read by screen readers
              aria-hidden={copy > 0 ? true : undefined}
            >
              {capabilities.map((item, i) => (
                <li
                  key={item}
                  className="flex min-w-[180px] items-center gap-[18px] border-r border-white/[.27] px-[18px] font-display text-xs font-medium leading-[normal] whitespace-nowrap sm:min-w-[200px] sm:px-[25px] md:min-w-[210px]"
                >
                  <b className="text-[9px] font-medium leading-[normal] text-[#6a2b0b]">
                    {String(i + 1).padStart(2, '0')}
                  </b>
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
