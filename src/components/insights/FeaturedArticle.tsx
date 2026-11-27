import Image from 'next/image'
import { featuredInsight } from '@/data/insights'
import TextLink from '@/components/ui/TextLink'

export default function FeaturedArticle() {
  const { image, imageAlt, label, title, excerpt, href } = featuredInsight

  return (
    <article className="mb-20 grid grid-cols-1 bg-warm md:grid-cols-[1.2fr_.8fr]">
      <div className="relative h-[250px] sm:h-[380px] md:h-auto md:min-h-[480px]">
        <Image src={image} alt={imageAlt} fill sizes="(max-width: 800px) 100vw, 60vw" className="object-cover" />
      </div>
      <div className="self-center px-[25px] py-10 sm:px-[55px] sm:py-[65px]">
        <span className="text-[10px] uppercase tracking-[.14em] text-orange">{label}</span>
        <h2 className="my-5 text-[28px] leading-[1.25] text-navy sm:text-[35px]">{title}</h2>
        <p className="leading-[1.7] text-[#6c777e]">{excerpt}</p>
        <TextLink href={href}>Read the insight</TextLink>
      </div>
    </article>
  )
}
