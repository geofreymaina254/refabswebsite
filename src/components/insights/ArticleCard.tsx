import Image from 'next/image'
import type { Article } from '@/types'
import TextLink from '@/components/ui/TextLink'

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article>
      <div className="relative mb-5 h-[240px]">
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(max-width: 520px) 100vw, (max-width: 800px) 50vw, 420px"
          className="object-cover"
        />
      </div>
      <span className="text-[10px] uppercase tracking-[.14em] text-orange">{article.category}</span>
      <h3 className="my-[10px] text-[20px] leading-[1.35] text-navy">{article.title}</h3>
      <p className="text-[13px] leading-[1.65] text-[#778189]">{article.excerpt}</p>
      <TextLink href={article.href}>Read article</TextLink>
    </article>
  )
}
