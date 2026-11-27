import type { Project, ProjectCategory } from '@/types'
import { images } from './images'

export const projects: Project[] = [
  { name: 'Hyatt Regency Nairobi', category: 'Hospitality', image: images.hotel },
  { name: 'JW Marriott', category: 'Hospitality', image: images.building },
  { name: 'Canadian Embassy', category: 'Institutional', image: images.office },
  { name: 'Dormans Coffee', category: 'Commercial', image: images.industrial },
  { name: 'Trade Development Bank', category: 'Commercial', image: images.building },
  { name: 'IBERAFRICA', category: 'Industrial', image: images.industrial },
]

export const projectFilters: Array<'All' | ProjectCategory> = [
  'All',
  'Hospitality',
  'Commercial',
  'Institutional',
  'Industrial',
]
