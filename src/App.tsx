import { useState } from 'react'
import { products, demoNotice, type Product } from './catalog'
import { matchingVariants, filters, findProducts, type Filter } from './filters'
import { addLine, lineKey, setQuantity, type CartLine } from './cart'
import { cents, money } from './money'
import { Bottle } from './components'
import { ProductDetail } from './ProductDetail'
import { CartPanel } from './CartPanel'

export function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [selected, setSelected] = useState<Product>()
  const [cartOpen, setCartOpen] = useState(false)
  const [lines, setLines] = useState<CartLine[]>([])
  const visible = findProducts(query, filter)
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0)
  const featured = products[0]

  return <>
    <header className="site-header" id="inicio">
      <nav className="shell nav-row" aria-label="Navegación principal">
        <a className="wordmark" href="#inicio">Legacy Scents</a>
        <div className="nav-actions">
          <a href="#catalogo" className="catalog-link">Catálogo</a>
          <button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={'Carrito, ' + itemCount + ' unidades'}>
            Carrito <span>{itemCount}</span>
          </button>
        </div>
      </nav>
    </header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Perfumería · Catálogo demo</p>
            <h1 id="hero-title">Encuentra tu<br />próxima fragancia.</h1>
            <p>Explora perfumes sellados, decants y sprays. Descubre sus notas y elige tu presentación.</p>
            <a className="primary" href="#catalogo">Explorar catálogo</a>
          </div>
          {featured && <figure className="hero-figure">
            <div className="bottle hero-bottle"><Bottle product={featured} eager /></div>
            <figcaption>{featured.name} <span>·</span> {featured.brand}</figcaption>
          </figure>}
        </div>
      </section>
      <p className="notice">{demoNotice}.</p>

      <section className="shell catalog" id="catalogo" aria-labelledby="catalog-title">
        <div className="catalog-heading">
          <h2 id="catalog-title">El catálogo</h2>
          <label className="search">
            <span className="sr-only">Buscar por marca o perfume</span>
            <span className="search-icon" aria-hidden="true" />
            <input type="search" placeholder="Buscar por marca o perfume" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
        </div>
        <div className="filter-row">
          <div className="filters" role="group" aria-label="Filtrar por presentación">
            {filters.filter(option => option.id !== 'sprays' || products.some(product => matchingVariants(product, 'sprays').length)).map(option =>
              <button key={option.id} aria-pressed={option.id === filter} onClick={() => setFilter(option.id)}>{option.label}</button>
            )}
          </div>
          <p className="result-count" role="status">{visible.length} {visible.length === 1 ? 'perfume' : 'perfumes'}</p>
        </div>
        {visible.length ? <ul className="product-grid">
          {visible.map(product => {
            const price = Math.min(...matchingVariants(product, filter).map(variant => cents(variant.priceUsd)))
            return <li key={product.id} className="product-card">
              <div className="bottle card-bottle"><Bottle product={product} /></div>
              <div className="card-copy">
                <p className="eyebrow">{product.brand}</p>
                <h3>{product.name}</h3>
                <p className="card-price">Desde <strong>{money(price)}</strong></p>
                <button className="secondary w-full" aria-label={'Ver detalles de ' + product.name} onClick={() => setSelected(product)}>Ver detalles</button>
              </div>
            </li>
          })}
        </ul> : <div className="empty-results">
          <h3>No encontramos perfumes</h3>
          <p>Prueba otro nombre, marca o presentación.</p>
          <button className="secondary" onClick={() => { setQuery(''); setFilter('all') }}>Restablecer búsqueda</button>
        </div>}
      </section>
    </main>
    <footer className="site-footer">
      <div className="shell footer-row">
        <a className="wordmark" href="#inicio">Legacy Scents</a>
        <p>Catálogo demostrativo · Precios sujetos a confirmación</p>
      </div>
    </footer>

    {selected && <ProductDetail key={selected.id} product={selected}
      initialVariant={matchingVariants(selected, filter)[0]} onClose={() => setSelected(undefined)}
      onAdd={item => {
        setLines(current => addLine(current, item))
        setSelected(undefined)
        setCartOpen(true)
      }} />}
    {cartOpen && <CartPanel lines={lines} onClose={() => setCartOpen(false)}
      onQuantity={(key, quantity) => setLines(current => setQuantity(current, key, quantity))}
      onRemove={key => setLines(current => current.filter(line => lineKey(line) !== key))} />}
  </>
}

