import type { IconType } from 'react-icons'

export interface NavItem {
  label: string
  href: string
}

export interface Service {
  number: string
  title: string
  text: string
  icon: IconType
}

export interface ServiceDivision {
  number: string
  title: string
  items: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export type ProjectCategory = 'Hospitality' | 'Commercial' | 'Institutional' | 'Industrial'

export interface Project {
  name: string
  category: ProjectCategory
  image: string
}

export interface Product {
  name: string
  category: string
  image: string
}

export interface Article {
  category: string
  title: string
  excerpt: string
  image: string
  href: string
}

export interface PageHeroContent {
  label: string
  title: string
  copy: string
}
