import Image from 'next/image'
import { ROUTES } from '@/lib/routes'
import type { Product } from '@/types'
import TextLink from '@/components/ui/TextLink'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      <div className="relative h-[280px] overflow-hidden bg-warm">
        <Image
          src={product.image}
          alt="Fire protection equipment"
          fill
          sizes="(max-width: 520px) 100vw, (max-width: 800px) 50vw, 420px"
          className="object-cover saturate-[.65] transition-all duration-[400ms] group-hover:scale-[1.03]"
        />
      </div>
      <span className="mt-5 block text-[10px] uppercase tracking-[.14em] text-orange">{product.category}</span>
      <h3 className="my-[9px] text-[20px] text-navy">{product.name}</h3>
      <p className="text-xs text-[#78828a]">Technical selection and supply support available.</p>
      <TextLink href={ROUTES.quote}>Enquire about product</TextLink>
    </article>
  )
}
