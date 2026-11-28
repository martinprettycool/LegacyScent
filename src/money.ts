const formatter = new Intl.NumberFormat('es-EC', {
  style: 'currency', currency: 'USD', currencyDisplay: 'code',
})

export function cents(priceUsd: number) {
  return Math.round(priceUsd * 100)
}

export function money(valueInCents: number) {
  return formatter.format(valueInCents / 100)
}

