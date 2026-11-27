# REFABS – Next.js website

Fire protection engineering website, converted from the Figma Make (Vite + hash-router) export
to **Next.js App Router + TypeScript + Tailwind v4**.

- Every internal link uses `next/link` (no `<a>` tags, no `window.location.hash`)
- Every image uses `next/image`
- All icons come from `react-icons` (`fi` = Feather, `fa` for the social logos)

## Getting started

```bash
npm install
npm run dev
```

### Dropping this into an existing Next.js project

1. Copy `src/` (merge `app/`, add `components/`, `data/`, `lib/`, `types/`), and `public/images/`.
2. `npm i react-icons` and make sure Tailwind v4 is set up (`tailwindcss` + `@tailwindcss/postcss`).
3. Add the Unsplash host to `next.config.ts` (see this repo's file) – or replace the photos with your own in `/public`.
4. Make sure your `@/*` path alias points to `./src/*` (default with `create-next-app --src-dir`).

## Routes

| Original (hash) | Route                               | File                                              |
| --------------- | ----------------------------------- | ------------------------------------------------- |
| `#home`         | `/`                                 | `src/app/page.tsx`                                |
| `#about`        | `/about`                            | `src/app/about/page.tsx`                          |
| `#services`     | `/services`                         | `src/app/services/page.tsx`                       |
| `#service`      | `/services/fire-safety-engineering` | `src/app/services/fire-safety-engineering/page.tsx` |
| `#projects`     | `/projects`                         | `src/app/projects/page.tsx`                       |
| `#products`     | `/products`                         | `src/app/products/page.tsx`                       |
| `#insights`     | `/insights`                         | `src/app/insights/page.tsx`                       |
| `#contact`      | `/contact`                          | `src/app/contact/page.tsx`                        |
| `#quote`        | `/quote`                            | `src/app/quote/page.tsx`                          |

All URLs live in `src/lib/routes.ts`.

## Structure

```
src/
├─ app/                     # routes only – pages just compose components
│  ├─ layout.tsx            # fonts (next/font), Header, <main>, Footer
│  ├─ styles.css            # the ONLY stylesheet: Tailwind import + theme tokens
│  ├─ sitemap.ts / robots.ts
│  ├─ icon.png              # favicon
│  └─ <route>/page.tsx
├─ components/
│  ├─ layout/               # Header (client), Footer, Logo
│  ├─ seo/                  # JsonLd
│  ├─ ui/                   # ButtonLink, ButtonRow, TextLink, Eyebrow, SectionHead, SectionNumber,
│  │                        # PageHero, FinalCTA
│  ├─ home/                 # Hero, CapabilityRail, Intro, ServicesOverview, Expertise,
│  │                        # FeaturedProjects, WhyRefabs, Standards
│  ├─ services/             # ServiceCard, ServiceGrid, DivisionGrid, CapabilitiesSection,
│  │                        # ServiceOverview, ScopeOfWork, ServiceFaq, FaqAccordion (client)
│  ├─ about/                # CompanyIntro, MissionVision, Process, Industries
│  ├─ projects/             # ProjectCard, PortfolioCard, ProjectsGallery (client filter)
│  ├─ products/             # ProductCard, ProductCatalog (client search + filter)
│  ├─ insights/             # FeaturedArticle, ArticleCard, ArticleGrid
│  └─ contact/              # ContactInfo, EnquiryForm (client), ContactSection
├─ data/                    # all copy/content as typed data (edit text here, not in JSX)
│                           # incl. seo.ts: title + description for every page
├─ lib/                     # routes.ts, cn.ts, layout.ts (container/section classes), seo.ts
└─ types/
```

Only components that need state are client components (`Header`, `FaqAccordion`,
`ProjectsGallery`, `ProductCatalog`, `EnquiryForm`). Everything else is a Server Component.

## Styling

Tailwind only. There is a single stylesheet, `src/app/styles.css`, which holds:

- `@import 'tailwindcss'`
- `@theme` tokens: brand colours (`navy`, `orange`, `warm`, ...), fonts (`font-display` = Manrope),
  and the breakpoints from the original design
- two tiny base rules (headings use the display font; buttons get a pointer cursor)

Everything else is utility classes in the components. Things worth knowing:

- **Breakpoints are mobile-first:** base = up to 520px, `sm:` 521px+, `md:` 801px+, `lg:` 1101px+
  (the same three cut-offs the original CSS used, just inverted).
- **Shared layout classes** live in `src/lib/layout.ts` (`container`, `sectionY`, `icon`).
- **Buttons:** `components/ui/button-styles.ts` is the single source for button classes, used by
  `<ButtonLink>` and by real `<button>`s (the enquiry form).
- To change a brand colour, edit it once under `@theme` in `styles.css`.

## SEO

- `data/seo.ts` holds the title, description, keywords and path for every page.
- `lib/seo.ts` has `createMetadata()`, which each `page.tsx` uses to emit the title, description,
  canonical URL, Open Graph and Twitter card tags.
- `app/layout.tsx` sets `metadataBase`, the title template (`%s | REFABS`), robots, viewport/theme colour
  and Organization (LocalBusiness) JSON-LD. The service page also emits FAQPage + BreadcrumbList JSON-LD.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt` from the same data.
- **Set `NEXT_PUBLIC_SITE_URL`** (e.g. in `.env.production`) to the real domain. Canonical URLs, the sitemap
  and share images all resolve against it. The fallback in `data/site.ts` is only a placeholder.
- The social share image is `/images/refabs-hero.png`. Swap in a 1200x630 image when you have one
  (update `ogImage` in `lib/seo.ts`).

## Things to know

- **Enquiry form:** it only shows the success state. Wire `handleSubmit` in
  `components/contact/EnquiryForm.tsx` to an API route / server action / email service.
- **Service detail:** the design only included one detail page (Fire Safety Engineering), so every
  service card links to it. To add more, turn it into `services/[slug]/page.tsx` driven by `data/services.ts`.
- **Insights:** article cards link back to `/insights` because there are no article pages yet.
- **Placeholders to fill in:** social URLs in `data/site.ts` (the JSON-LD `sameAs` list ignores `#`);
  Unsplash photos -> your own in `/public`.
- **Staging:** pages are indexable. For a private staging site, add `robots: { index: false }` in
  `layout.tsx` metadata.
