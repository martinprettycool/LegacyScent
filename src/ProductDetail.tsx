import { useState } from 'react'
import { variantLabel, type Product, type Variant } from './catalog'
import { Bottle, Modal, Quantity } from './components'
import { cents, money } from './money'
import type { CartLine } from './cart'

export function ProductDetail({ product, initialVariant, onClose, onAdd }: {
  product: Product; initialVariant?: Variant; onClose: () => void; onAdd: (line: CartLine) => void
}) {
  const [variantId, setVariantId] = useState(initialVariant?.id ?? product.variants[0]?.id)
  const [quantity, setQuantity] = useState(1)
  const variant = product.variants.find(item => item.id === variantId)
  return <Modal titleId="product-title" onClose={onClose}>
    <div className="detail-grid">
      <div className="bottle detail-photo"><Bottle product={product} /></div>
      <div className="detail-info">
        <p className="eyebrow">{product.brand}</p>
        <h2 id="product-title">{product.name}</h2>
        <h3>Notas aromáticas</h3>
        {product.notes.length
          ? <ul className="notes">{product.notes.map(note => <li key={note}>{note}</li>)}</ul>
          : <p className="muted">Por confirmar con Legacy Scents.</p>}
        <label className="field-label" htmlFor="variant">Presentación</label>
        <select id="variant" value={variantId} onChange={event => setVariantId(event.target.value)}>
          {product.variants.map(item => <option key={item.id} value={item.id}>{variantLabel(item)} · {money(cents(item.priceUsd))}</option>)}
        </select>
        {variant && <>
          <div className="purchase-row">
            <Quantity value={quantity} onChange={setQuantity} label="Cantidad del producto" />
            <strong aria-live="polite">{money(cents(variant.priceUsd))}</strong>
          </div>
          <button className="primary w-full" onClick={() => onAdd({ product, variant, quantity })}>Agregar al carrito</button>
        </>}
      </div>
    </div>
  </Modal>
}

