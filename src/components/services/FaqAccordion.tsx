'use client'

import { useState } from 'react'
import { FiMinus, FiPlus } from 'react-icons/fi'
import type { FaqItem } from '@/types'

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number>(0)

  return (
    <div>
      {items.map(({ question, answer }, i) => {
        const isOpen = openIndex === i
        return (
          <article key={question} className="border-b border-[#d3d9dc]">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              className="flex w-full justify-between py-6 text-left text-navy"
            >
              <b className="font-display text-base font-medium leading-[normal]">{question}</b>
              <span className="flex h-[33px] items-center text-[22px] text-orange">
                {isOpen ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
              </span>
            </button>
            {isOpen && <p className="pr-10 text-[13px] leading-[1.75] text-[#66727a]">{answer}</p>}
          </article>
        )
      })}
    </div>
  )
}
