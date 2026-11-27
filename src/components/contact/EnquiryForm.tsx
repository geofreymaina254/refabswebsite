'use client'

import { useState } from 'react'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import { icon } from '@/lib/layout'
import { projectTypes, type ContactVariant } from '@/data/contact'
import { services } from '@/data/services'
import { buttonClass } from '@/components/ui/button-styles'

const labelClass =
  'mb-[22px] flex flex-col gap-[9px] text-[10px] uppercase tracking-[.1em] text-[#66727a]'
const fieldClass =
  'resize-y border border-[#d4dadd] bg-white p-[15px] text-[13px] tracking-normal text-charcoal normal-case outline-0 focus:border-navy'

export default function EnquiryForm({ variant }: { variant: ContactVariant }) {
  const [sent, setSent] = useState(false)
  const isQuote = variant === 'quote'

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // TODO: send `new FormData(e.currentTarget)` to your API route / server action / email service.
    setSent(true)
  }

  if (sent) {
    return (
      <div className="bg-warm px-[22px] py-[35px] sm:p-[55px]">
        <div className="px-5 py-[80px] text-center">
          <FiCheckCircle className={`${icon} mx-auto size-[55px] text-orange`} aria-hidden="true" />
          <h2 className="mt-[25px] mb-3 text-[30px] text-navy">Thank you for your enquiry.</h2>
          <p className="leading-[1.7] text-[#69757d]">
            Our team will review your message and respond using the details provided.
          </p>
          <button type="button" className={buttonClass('navy')} onClick={() => setSent(false)}>
            Send another enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-warm px-[22px] py-[35px] sm:p-[55px]">
      <div>
        <span className="text-[10px] uppercase tracking-[.15em] text-orange">
          {isQuote ? 'Request a quotation' : 'Contact form'}
        </span>
        <h2 className="mt-3 mb-[35px] text-[30px] text-navy">{isQuote ? 'Project information' : 'How can we help?'}</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-x-[18px] sm:gap-y-[22px]">
          <label className={labelClass}>
            Full name *
            <input name="fullName" required placeholder="Your full name" className={fieldClass} />
          </label>
          <label className={labelClass}>
            Organisation
            <input name="organisation" placeholder="Company or organisation" className={fieldClass} />
          </label>
          <label className={labelClass}>
            Email address *
            <input name="email" required type="email" placeholder="name@company.com" className={fieldClass} />
          </label>
          <label className={labelClass}>
            Telephone
            <input name="phone" type="tel" placeholder="+254" className={fieldClass} />
          </label>
          <label className={labelClass}>
            Service required
            <select name="service" defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.title}>{s.title}</option>
              ))}
            </select>
          </label>
          {isQuote && (
            <label className={labelClass}>
              Project type
              <select name="projectType" defaultValue="" className={fieldClass}>
                <option value="" disabled>
                  Select project type
                </option>
                {projectTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
          )}
        </div>

        <label className={labelClass}>
          Project description
          <textarea
            name="message"
            rows={5}
            placeholder="Briefly describe your building, requirements and timeline"
            className={fieldClass}
          />
        </label>

        <button className={buttonClass('orange')} type="submit">
          Submit enquiry <FiArrowRight className={`${icon} size-[18px]`} aria-hidden="true" />
        </button>
        <small className="mt-[15px] ml-0 block text-[9px] text-[#8a949a] sm:mt-0 sm:ml-[15px] sm:inline">
          By submitting this form, you agree to be contacted about your enquiry.
        </small>
      </form>
    </div>
  )
}
