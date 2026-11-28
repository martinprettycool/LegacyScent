import { products, type Format, type Product } from './catalog'

export type Filter = Format | 'all'

export const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'decant', label: 'Decants' },
  { id: 'sellado', label: 'Sellados' },
  { id: 'sprays', label: 'Sprays' },
]

function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

export function matchingVariants(product: Product, filter: Filter) {
  return product.variants.filter(variant => filter === 'all' || variant.format === filter)
}

export function findProducts(query: string, filter: Filter) {
  const terms = normalize(query).split(/\s+/)
  return products.filter(product => {
    const text = normalize(product.brand + ' ' + product.name)
    return terms.every(term => text.includes(term)) && matchingVariants(product, filter).length > 0
  })
}

