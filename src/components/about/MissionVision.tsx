import { container, sectionY } from '@/lib/layout'

const labelClass = 'text-[11px] uppercase tracking-[.15em] text-[#f39560]'
const statementClass = 'mt-[25px] text-[30px] font-normal leading-[1.45]'

export default function MissionVision() {
  return (
    <section className={`bg-navy text-white ${sectionY}`}>
      <div className={`${container} grid gap-[60px] sm:gap-[100px] md:grid-cols-2`}>
        <div className="border-b border-white/[.21] pb-[50px] sm:border-r sm:border-b-0 sm:pr-[80px] sm:pb-0">
          <span className={labelClass}>Our mission</span>
          <h2 className={statementClass}>
            To protect life and property through dependable, intelligently engineered fire safety solutions.
          </h2>
        </div>
        <div>
          <span className={labelClass}>Our vision</span>
          <h2 className={statementClass}>
            To set the regional benchmark for technical excellence in fire protection engineering.
          </h2>
        </div>
      </div>
    </section>
  )
}
