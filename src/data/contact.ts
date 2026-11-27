import type { PageHeroContent } from '@/types'

export type ContactVariant = 'contact' | 'quote'

export const contactHero: Record<ContactVariant, PageHeroContent> = {
  contact: {
    label: 'Contact REFABS',
    title: 'Start a conversation with our team.',
    copy: 'Talk to our specialists about fire engineering, systems or ongoing technical support.',
  },
  quote: {
    label: 'Project enquiry',
    title: 'Tell us about your project.',
    copy: 'Share your requirements and our technical team will help define the right next step.',
  },
}

export const projectTypes = [
  'New development',
  'Existing building',
  'System upgrade',
  'Maintenance support',
]
