import { type Product, type Variant, variantLabel, demoNotice } from './catalog'
import { cents, money } from './money'

export interface CartLine {
  product: Product
  variant: Variant
  quantity: number
}

export function lineKey({ product, variant }: CartLine) {
  return product.id + '/' + variant.id
}

export function validQuantity(quantity: number) {
  return Number.isSafeInteger(quantity) && quantity > 0
}

export function addLine(lines: CartLine[], item: CartLine) {
  if (!validQuantity(item.quantity)) return lines
  const existing = lines.find(line => lineKey(line) === lineKey(item))
  if (!existing) return [...lines, item]
  return setQuantity(lines, lineKey(item), existing.quantity + item.quantity)
}

export function setQuantity(lines: CartLine[], key: string, quantity: number) {
  if (!validQuantity(quantity)) return lines
  return lines.map(line => lineKey(line) === key ? { ...line, quantity } : line)
}

export function subtotal(line: CartLine) {
  return cents(line.variant.priceUsd) * line.quantity
}

export function total(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + subtotal(line), 0)
}

export function orderSummary(lines: CartLine[]) {
  return [
    'Legacy Scents · Resumen de pedido demostrativo',
    '',
    ...lines.map(line => [
      line.product.brand + ' — ' + line.product.name,
      variantLabel(line.variant) + ' | Cantidad: ' + line.quantity,
      'Precio unitario: ' + money(cents(line.variant.priceUsd)) + ' | Subtotal: ' + money(subtotal(line)),
      '',
    ].join('\n')),
    'Total: ' + money(total(lines)),
    demoNotice,
  ].join('\n')
}

