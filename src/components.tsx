import { useEffect, useRef, useState, type ReactNode } from 'react'
import { photoPath, type Product } from './catalog'
import { validQuantity } from './cart'

export function Bottle({ product, eager = false }: { product: Product; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className="photo-placeholder">Fotografía no disponible</span>
    : <img src={photoPath(product)} alt={product.brand + ' — ' + product.name}
        loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined}
        onError={() => setFailed(true)} />
}

export function Modal({ children, onClose, titleId, drawer = false }: {
  children: ReactNode; onClose: () => void; titleId: string; drawer?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])
  return <dialog ref={ref} className={drawer ? 'drawer' : 'modal'} aria-labelledby={titleId}
    onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="dialog-content">
      <button className="close-button" type="button" aria-label="Cerrar" onClick={onClose}>×</button>
      {children}
    </div>
  </dialog>
}

export function Quantity({ value, onChange, label }: {
  value: number; onChange: (value: number) => void; label: string
}) {
  return <div className="stepper" role="group" aria-label={label}>
    <button type="button" aria-label="Disminuir cantidad" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
    <output aria-label="Cantidad">{value}</output>
    <button type="button" aria-label="Aumentar cantidad" disabled={!validQuantity(value + 1)} onClick={() => onChange(value + 1)}>+</button>
  </div>
}

