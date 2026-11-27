import type { Product } from '@/types'
import { images } from './images'

export const products: Product[] = [
  { name: 'Portable fire extinguishers', category: 'Fire extinguishers', image: images.systems },
  { name: 'Addressable alarm systems', category: 'Fire alarm equipment', image: images.alarm },
  { name: 'Clean agent suppression', category: 'Suppression systems', image: images.industrial },
  { name: 'Fire pump systems', category: 'Fire pumps', image: images.systems },
  { name: 'Hydrant & hose reel systems', category: 'Fire hydrants', image: images.industrial },
  { name: 'Emergency safety equipment', category: 'Safety accessories', image: images.alarm },
]

export const ALL_PRODUCTS = 'All products'

export const productCategories = [ALL_PRODUCTS, ...new Set(products.map((p) => p.category))]
