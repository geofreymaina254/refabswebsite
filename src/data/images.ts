const unsplash = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

/** Shared photography used across the site. */
export const images = {
  engineer: unsplash('photo-1581092160607-ee22621dd758', 1400),
  building: unsplash('photo-1486406146926-c627a92ad1ab', 1600),
  systems: unsplash('photo-1621905252507-b35492cc74b4', 1400),
  alarm: unsplash('photo-1558002038-1055907df827', 1200),
  office: unsplash('photo-1497366754035-f200968a6e72', 1400),
  industrial: unsplash('photo-1504917595217-d4dc5ebe6122', 1400),
} as const

export const HERO_IMAGE = '/images/refabs-hero.png'

export const HYATT_IMAGE = '/images/hyatt.webp'
export const JW_MARR = '/images/jwmarriot.jpg'
export const TDB = '/images/tdb.jpg'
