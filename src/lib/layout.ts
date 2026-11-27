/**
 * Shared layout class strings. Tailwind picks these up because it scans every
 * source file, so they behave exactly like classes written inline.
 */

/** Centered page column: 1280px max, with side gutters that grow with the viewport. */
export const container =
  'mx-auto w-[calc(100%_-_2rem)] sm:w-[calc(100%_-_2.5rem)] md:w-[min(1280px,calc(100%_-_3rem))] lg:w-[min(1280px,calc(100%_-_4rem))]'

/** Vertical rhythm for a page section. */
export const sectionY = 'py-16 sm:py-[75px] md:py-[90px] lg:py-[120px]'

/** Feather/Fa icon baseline (size is set per usage, e.g. `size-[18px]`). */
export const icon = 'shrink-0 stroke-[1.6]'
