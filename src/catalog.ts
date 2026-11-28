import catalog from '../products.json'

export type Format = 'decant' | 'sellado' | 'sprays'

export type Variant = { id: string; priceUsd: number } & (
  | { format: 'decant' | 'sellado'; sizeMl: number | null }
  | { format: 'sprays'; sprays: number }
)

export interface Product {
  id: string
  brand: string
  name: string
  variants: Variant[]
  notes: string[]
}

function isFormat(format: string): format is Format {
  return format === 'decant' || format === 'sellado' || format === 'sprays'
}

export const products: Product[] = catalog.products.map(({ id, brand, name, notes, variants }) => ({
  id, brand, name, notes,
  variants: variants.map((variant): Variant => {
    const { id, priceUsd, format } = variant
    if (isFormat(format)) {
      if (format === 'sprays' && typeof variant.sprays === 'number') {
        return { id, priceUsd, format, sprays: variant.sprays }
      }
      if (format !== 'sprays') return { id, priceUsd, format, sizeMl: variant.sizeMl ?? null }
    }
    throw new Error('Formato de presentación inválido: ' + id)
  }),
}))

const photoNames: Record<string, string> = {
  '9pm': 'afnan-9pm',
  'dior-homme-intense-edp': 'dior-homme',
}

export function photoPath(product: Product) {
  return import.meta.env.BASE_URL + 'catalog/products/' + (photoNames[product.id] ?? product.id) + '.png'
}

export const demoNotice = 'Prototipo demostrativo. Los pedidos no se procesan y la disponibilidad debe confirmarse con Legacy Scents'

export function variantLabel(variant: Variant) {
  if (variant.format === 'sprays') return variant.sprays + ' sprays'
  const label = variant.format === 'decant' ? 'Decant' : 'Sellado'
  return variant.sizeMl === null ? label : label + ' · ' + variant.sizeMl + ' ml'
}

