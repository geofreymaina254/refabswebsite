import { services } from '@/data/services'
import ServiceCard from './ServiceCard'

// 12-column grid: row one is 5·3·4, row two is 4·3·5 (cards 1 & 6 wide, 2 & 5 narrow).
const desktopSpans = ['md:col-span-5', 'md:col-span-3', 'md:col-span-4', 'md:col-span-4', 'md:col-span-3', 'md:col-span-5']

export default function ServiceGrid({ linkLabel }: { linkLabel: string }) {
  return (
    <div className="grid grid-cols-12 border-t border-l border-[#cfd5d8]">
      {services.map((service, i) => (
        <ServiceCard
          key={service.title}
          service={service}
          linkLabel={linkLabel}
          desktopSpan={desktopSpans[i] ?? 'md:col-span-4'}
        />
      ))}
    </div>
  )
}
