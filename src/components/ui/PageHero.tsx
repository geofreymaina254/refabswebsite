import Image from 'next/image'
import { images } from '@/data/images'
import { container } from '@/lib/layout'
import Eyebrow from './Eyebrow'

interface PageHeroProps {
  label: string
  title: string
  copy: string
  image?: string
}

export default function PageHero({ label, title, copy, image = images.building }: PageHeroProps) {
  return (
    <section className="relative h-[470px] bg-navy text-white sm:h-[480px] md:h-[530px]">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[#0a2236c7]" />
      <div className={`${container} relative flex h-full flex-col justify-center border-l border-white/[.14] pt-[30px]`}>
        <Eyebrow light className="mb-[22px] ml-5 sm:ml-[35px]">
          {label}
        </Eyebrow>
        <h1 className="mb-5 max-w-[900px] pl-5 text-[40px] font-medium leading-[1.08] tracking-[-.04em] sm:pl-[35px] sm:text-[length:clamp(45px,5vw,70px)]">
          {title}
        </h1>
        <p className="ml-5 max-w-[650px] leading-[1.7] text-[#d4dce1] sm:ml-[35px]">{copy}</p>
      </div>
    </section>
  )
}
