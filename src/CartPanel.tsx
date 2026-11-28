import { useRef, useState } from 'react'
import { type CartLine, lineKey, orderSummary, subtotal, total } from './cart'
import { variantLabel } from './catalog'
import { Bottle, Modal, Quantity } from './components'
import { cents, money } from './money'

export function CartPanel({ lines, onClose, onQuantity, onRemove }: {
  lines: CartLine[]; onClose: () => void; onQuantity: (key: string, quantity: number) => void
  onRemove: (key: string) => void
}) {
  const [showSummary, setShowSummary] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  const summaryField = useRef<HTMLTextAreaElement>(null)
  const summary = orderSummary(lines)

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopyStatus('Resumen copiado.')
    } catch {
      summaryField.current?.focus()
      summaryField.current?.select()
      setCopyStatus('El resumen está seleccionado para copiarlo manualmente.')
    }
  }

  return <Modal drawer titleId="cart-title" onClose={onClose}>
    <h2 id="cart-title">Tu carrito</h2>
    {lines.length === 0 ? <div className="cart-empty">
      <p>Tu carrito está vacío.</p>
      <button className="primary" onClick={onClose}>Explorar catálogo</button>
    </div> : <>
      <ul className="cart-lines">
        {lines.map(line => {
          const key = lineKey(line)
          const name = line.product.name + ' · ' + variantLabel(line.variant)
          return <li key={key} className="cart-line">
            <div className="bottle cart-photo"><Bottle product={line.product} /></div>
            <div className="min-w-0">
              <h3>{line.product.name}</h3>
              <p className="muted">{variantLabel(line.variant)} · {money(cents(line.variant.priceUsd))} c/u</p>
              <div className="cart-controls">
                <Quantity value={line.quantity} label={'Cantidad de ' + name} onChange={quantity => {
                  setCopyStatus('')
                  onQuantity(key, quantity)
                }} />
                <button className="text-button" aria-label={'Eliminar ' + name} onClick={() => {
                  setCopyStatus('')
                  onRemove(key)
                }}>Eliminar</button>
              </div>
              <strong>{money(subtotal(line))}</strong>
            </div>
          </li>
        })}
      </ul>
      <div className="cart-total"><span>Total</span><strong>{money(total(lines))}</strong></div>
      <button className="primary w-full" aria-expanded={showSummary} onClick={() => setShowSummary(!showSummary)}>
        {showSummary ? 'Ocultar resumen' : 'Preparar resumen'}
      </button>
      {showSummary && <section className="summary" aria-label="Resumen de pedido">
        <label htmlFor="summary" className="field-label">Resumen de pedido demostrativo</label>
        <textarea id="summary" ref={summaryField} readOnly value={summary} rows={8} />
        <button className="secondary w-full" onClick={copySummary}>Copiar resumen</button>
        <p role="status">{copyStatus}</p>
      </section>}
    </>}
  </Modal>
}

