export const site = {
  name: 'REFABS',
  // TODO: set NEXT_PUBLIC_SITE_URL to the production domain (no trailing slash). This is only a fallback.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.refabs.com').replace(/\/$/, ''),
  locale: 'en_KE',
  tagline: 'Reliable Fire & Building Services',
  description:
    'Explore REFABS fire protection engineering, services, projects and safety products, and connect with experts for consultations and quotations.',
  phone: '+254 729 151 906',
  phoneHref: 'tel:+254729151906',
  email: 'info@refabse.com',
  emailHref: 'mailto:info@refabse.com',
  addressLines: ['Gichugu Road', 'Nairobi, Kenya'],
  // TODO: replace the "#" placeholders with the real profile URLs.
  socials: {
    linkedin: '#',
    facebook: '#',
  },
} as const
