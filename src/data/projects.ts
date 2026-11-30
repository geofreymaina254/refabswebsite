import type { Project, ProjectCategory } from '@/types'
import { HYATT_IMAGE, JW_MARR, TDB, images } from './images'

export const projects: Project[] = [
  { name: 'Hyatt Regency Nairobi', category: 'Hospitality', image: HYATT_IMAGE },
  { name: 'JW Marriott', category: 'Hospitality', image: JW_MARR },
  { name: 'Trade Development Bank', category: 'Commercial', image: TDB },

  { name: 'Canadian Embassy', category: 'Institutional', image: images.office },
  { name: 'Dormans Coffee', category: 'Commercial', image: images.industrial },
  { name: 'IBERAFRICA', category: 'Industrial', image: images.industrial },
]

export const projectFilters: Array<'All' | ProjectCategory> = [
  'All',
  'Hospitality',
  'Commercial',
  'Institutional',
  'Industrial',
]
