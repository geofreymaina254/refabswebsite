'use client'

import { useMemo, useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import { container, icon, sectionY } from '@/lib/layout'
import { ALL_PRODUCTS, productCategories, products } from '@/data/products'
import ProductCard from './ProductCard'

export default function ProductCatalog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(ALL_PRODUCTS)

  const list = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === ALL_PRODUCTS || p.category === category) &&
          p.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, category],
  )

  return (
    <section className={`${container} ${sectionY}`}>
      <div className="mb-[45px] grid grid-cols-1 gap-3 sm:grid-cols-[1fr_280px]">
        <label className="flex items-center border border-[#ccd3d7] px-[17px]">
          <FiSearch className={`${icon} size-[18px] text-[#7d878e]`} aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search product range"
            aria-label="Search product range"
            className="w-full p-4 outline-0"
          />
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
          className="h-[52px] border border-[#ccd3d7] bg-white px-[15px] sm:h-auto"
        >
          {productCategories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-x-[18px] gap-y-10 sm:grid-cols-2 md:grid-cols-3">
        {list.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  )
}
