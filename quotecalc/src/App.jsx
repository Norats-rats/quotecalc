import { useMemo, useState } from 'react'
import './App.css'

const products = [
  { id: 'mug', name: 'Ceramic mug', detail: 'Classic stoneware · 12 oz', price: 350, category: 'Drinkware', icon: '☕', color: 'peach' },
  { id: 'bottle', name: 'Everyday bottle', detail: 'Double-wall steel · 20 oz', price: 500, category: 'Drinkware', icon: '◉', color: 'blue' },
  { id: 'tote', name: 'Canvas tote', detail: 'Recycled cotton · Natural', price: 400, category: 'Bags', icon: '▱', color: 'green' },
  { id: 'notebook', name: 'Linen notebook', detail: 'Hardcover · 160 pages', price: 300, category: 'Stationery', icon: '▤', color: 'lavender' },
  { id: 'pen', name: 'Aluminum pen', detail: 'Refillable · Matte black', price: 50, category: 'Stationery', icon: '✎', color: 'yellow' },
  { id: 'hoodie', name: 'Everyday hoodie', detail: 'Organic cotton · Unisex', price: 1200, category: 'Apparel', icon: '♧', color: 'rose' },
  { id: 'travel-mug', name: 'Travel tumbler', detail: 'Insulated steel · 16 oz', price: 720, category: 'Drinkware', icon: '◍', color: 'blue' },
  { id: 'glass-cup', name: 'Glass cup', detail: 'Borosilicate · 10 oz', price: 390, category: 'Drinkware', icon: '◯', color: 'peach' },
  { id: 'coffee-press', name: 'Coffee press', detail: 'Glass and steel · 20 oz', price: 1250, category: 'Drinkware', icon: '♨', color: 'yellow' },
  { id: 'lunch-flask', name: 'Lunch flask', detail: 'Vacuum insulated · 16 oz', price: 980, category: 'Drinkware', icon: '◉', color: 'green' },
  { id: 'weekender', name: 'Weekender bag', detail: 'Cotton canvas · Olive', price: 2450, category: 'Bags', icon: '▱', color: 'green' },
  { id: 'pouch', name: 'Zip pouch', detail: 'Recycled canvas · Small', price: 290, category: 'Bags', icon: '▰', color: 'peach' },
  { id: 'daypack', name: 'City daypack', detail: 'Water-resistant · 18 L', price: 1980, category: 'Bags', icon: '▱', color: 'blue' },
  { id: 'market-bag', name: 'Market bag', detail: 'Organic cotton · Long handles', price: 420, category: 'Bags', icon: '▽', color: 'yellow' },
  { id: 'laptop-sleeve', name: 'Laptop sleeve', detail: 'Quilted cotton · 13 inch', price: 890, category: 'Bags', icon: '▰', color: 'lavender' },
  { id: 'planner', name: 'Weekly planner', detail: 'Undated · 52 weeks', price: 590, category: 'Stationery', icon: '▤', color: 'rose' },
  { id: 'sketchbook', name: 'Pocket sketchbook', detail: 'Recycled paper · 80 pages', price: 240, category: 'Stationery', icon: '▧', color: 'green' },
  { id: 'pen-set', name: 'Fineliner set', detail: 'Set of 6 · Assorted colors', price: 430, category: 'Stationery', icon: '✎', color: 'yellow' },
  { id: 'desk-pad', name: 'Desk pad', detail: 'Recycled paper · A3', price: 360, category: 'Stationery', icon: '▤', color: 'peach' },
  { id: 'journal', name: 'Pocket journal', detail: 'Softcover · 120 pages', price: 280, category: 'Stationery', icon: '▧', color: 'lavender' },
  { id: 'crewneck', name: 'Cotton crewneck', detail: 'Organic cotton · Unisex', price: 1590, category: 'Apparel', icon: '♧', color: 'green' },
  { id: 'cap', name: 'Everyday cap', detail: 'Cotton twill · Adjustable', price: 680, category: 'Apparel', icon: '⌒', color: 'yellow' },
  { id: 'tee', name: 'Essential tee', detail: 'Organic cotton · Unisex', price: 790, category: 'Apparel', icon: '♧', color: 'peach' },
  { id: 'socks', name: 'Ribbed socks', detail: 'Cotton blend · One size', price: 260, category: 'Apparel', icon: '♧', color: 'rose' },
  { id: 'apron', name: 'Workshop apron', detail: 'Heavyweight canvas · Natural', price: 1180, category: 'Apparel', icon: '♧', color: 'blue' },
  { id: 'desk-tray', name: 'Wood desk tray', detail: 'FSC beech · Small', price: 740, category: 'Home', icon: '▱', color: 'yellow' },
  { id: 'candle', name: 'Cedar candle', detail: 'Soy wax · 8 oz', price: 620, category: 'Home', icon: '♨', color: 'peach' },
  { id: 'tea-towel', name: 'Linen tea towel', detail: 'European flax · Natural', price: 510, category: 'Home', icon: '▧', color: 'lavender' },
  { id: 'coaster-set', name: 'Cork coaster set', detail: 'Set of 4 · Natural cork', price: 340, category: 'Home', icon: '◯', color: 'green' },
  { id: 'key-clip', name: 'Brass key clip', detail: 'Solid brass · Polished', price: 450, category: 'Accessories', icon: '⌘', color: 'yellow' },
]

const money = (amount) => new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(amount)
const productsPerPage = 25
const quoteTotals = (items) => items.reduce((totals, item) => {
  const product = products.find((entry) => entry.id === item.id)
  if (!product || !item.quantity) return totals
  const subtotal = product.price * item.quantity
  const discount = item.quantity >= 100 ? subtotal * 0.1 : 0
  totals.subtotal += subtotal
  totals.discount += discount
  totals.total += subtotal - discount
  return totals
}, { subtotal: 0, discount: 0, total: 0 })

const productIllustrations = {
  Drinkware: '/illustrations/irasutoya-mug.png',
  Bags: '/illustrations/irasutoya-tote.png',
  Stationery: '/illustrations/irasutoya-notebook.png',
  Apparel: '/illustrations/irasutoya-hoodie.png',
  Home: '/illustrations/irasutoya-candle.png',
  Accessories: '/illustrations/irasutoya-keyholder.png',
}

function ProductPlaceholder({ category, className }) {
  return <img className={className} src={productIllustrations[category]} alt="" loading="lazy" decoding="async" />
}

function App() {
  const [quantities, setQuantities] = useState({})
  const [page, setPage] = useState('order')
  const [filter, setFilter] = useState('All products')
  const [productPage, setProductPage] = useState(1)
  const [quoteName, setQuoteName] = useState('')
  const [savedQuotes, setSavedQuotes] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('northstar-quotes') || '[]')
      return Array.isArray(saved)
        ? saved.filter((quote) => quote && Array.isArray(quote.items)).map((quote) => ({ ...quote, totals: quoteTotals(quote.items) }))
        : []
    } catch (error) {
      console.error('Could not load saved quotes:', error)
      return []
    }
  })
  const [selectedQuote, setSelectedQuote] = useState(null)
  const [notice, setNotice] = useState('')

  const items = useMemo(() => products
    .filter((product) => (quantities[product.id] || 0) > 0)
    .map((product) => ({ ...product, quantity: quantities[product.id] })), [quantities])
  const totals = quoteTotals(items)
  const categories = ['All products', ...new Set(products.map((product) => product.category))]
  const visibleProducts = filter === 'All products' ? products : products.filter((product) => product.category === filter)
  const productPageCount = Math.max(1, Math.ceil(visibleProducts.length / productsPerPage))
  const pagedProducts = visibleProducts.slice((productPage - 1) * productsPerPage, productPage * productsPerPage)

  const updateQuantity = (id, amount) => {
    setQuantities((current) => {
      const next = Math.max(0, (current[id] || 0) + amount)
      return { ...current, [id]: next }
    })
    setSelectedQuote(null)
  }

  const saveQuote = () => {
    if (!items.length) {
      setNotice('Add at least one product before saving your quote.')
      return
    }
    const name = quoteName.trim() || `Quote ${String(savedQuotes.length + 1).padStart(3, '0')}`
    const quote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      date: new Date().toISOString(),
      items: items.map(({ id, quantity }) => ({ id, quantity })),
      totals,
    }
    const updatedQuotes = [quote, ...savedQuotes]
    try {
      localStorage.setItem('northstar-quotes', JSON.stringify(updatedQuotes))
    } catch (error) {
      console.error('Could not save quotes to this browser:', error)
      setNotice('This browser could not save your quote. Check its storage settings.')
      return
    }
    setSavedQuotes(updatedQuotes)
    setQuoteName('')
    setNotice(`“${name}” saved to your quotes.`)
    setPage('saved')
    setSelectedQuote(null)
  }

  const showQuote = (quote) => {
    setSelectedQuote(quote)
    setPage('checkout')
  }

  const startNewQuote = () => {
    setQuantities({})
    setQuoteName('')
    setSelectedQuote(null)
    setNotice('')
    setPage('order')
  }

  const displayedItems = selectedQuote
    ? selectedQuote.items.map((item) => {
      const product = products.find((entry) => entry.id === item.id)
      return product ? { ...product, quantity: item.quantity } : null
    }).filter(Boolean)
    : items
  const displayedTotals = selectedQuote ? selectedQuote.totals : totals

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setPage('order'); setSelectedQuote(null) }}>
          <span className="brand-mark">Q</span>
          <span>Quote builder<span className="brand-light"> / sales</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={page === 'order' ? 'nav-link active' : 'nav-link'} onClick={() => { setPage('order'); setSelectedQuote(null) }}>Products</button>
          <button className={page === 'checkout' ? 'nav-link active' : 'nav-link'} onClick={() => { setPage('checkout'); setSelectedQuote(null) }}>Review quote</button>
          <button className={page === 'saved' ? 'nav-link active' : 'nav-link'} onClick={() => setPage('saved')}>Saved quotes <span className="nav-count">{savedQuotes.length}</span></button>
        </nav>
        <div className="rep-profile"><span className="online-dot" /> Sales workspace <span className="avatar">LM</span></div>
      </header>

      <main>
        <div className="page-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> Daily Life Necessities - 10% off for the first 100 orders </div>
          <div className="heading-row">
            <div>
              <h1>{page === 'order' ? <>Good things,<br /><span>in good quantities.</span></> : page === 'checkout' ? <>Review your<br /><span>{selectedQuote ? selectedQuote.name : 'quote.'}</span></> : <>Your saved<br /><span>quotes.</span></>}</h1>
              <p className="intro">{page === 'order' ? 'Build a custom order for your customer. Volume pricing is applied automatically.' : page === 'checkout' ? 'A clear breakdown, ready to share with your customer.' : 'Pick up where you left off. Your quotes are saved in this browser.'}</p>
            </div>
            <div className="heading-meta"><span className="meta-number">{page === 'order' ? '01' : page === 'checkout' ? '02' : '03'}</span><span className="meta-rule" /><span>QUOTE BUILDER</span></div>
          </div>
        </div>

        {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message">×</button></div>}

        {page === 'order' && (
          <div className="order-layout">
            <section className="catalog">
              <div className="section-top">
                <div><span className="section-kicker">THE COLLECTION</span><h2>Choose your products</h2></div>
                <span className="product-count">{String(products.length).padStart(2, '0')} <span>pieces</span></span>
              </div>
              <div className="filters" aria-label="Filter products">
                {categories.map((category) => <button key={category} className={filter === category ? 'filter-chip selected' : 'filter-chip'} onClick={() => { setFilter(category); setProductPage(1) }}>{category}</button>)}
              </div>
              <div className="product-grid">
                {pagedProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className={`product-art ${product.color}`}>
                      <span className="art-index">0{products.indexOf(product) + 1}</span>
                      <ProductPlaceholder category={product.category} className="product-illustration" />
                      <span className="art-category">{product.category}</span>
                    </div>
                    <div className="product-info">
                      <div className="product-title-row"><h3>{product.name}</h3><span>{money(product.price)}<small> / ea</small></span></div>
                      <p>{product.detail}</p>
                      <div className="product-controls">
                        <div className="stepper" aria-label={`${product.name} quantity`}>
                          <button aria-label={`Remove 10 ${product.name}`} onClick={() => updateQuantity(product.id, -10)} disabled={!quantities[product.id]}>−10</button>
                          <button aria-label={`Remove one ${product.name}`} onClick={() => updateQuantity(product.id, -1)} disabled={!quantities[product.id]}>−</button>
                          <span className="quantity-value" aria-live="polite">{quantities[product.id] || 0}</span>
                          <button aria-label={`Add one ${product.name}`} onClick={() => updateQuantity(product.id, 1)}>+</button>
                          <button aria-label={`Add 10 ${product.name}`} onClick={() => updateQuantity(product.id, 10)}>+10</button>
                        </div>
                        {quantities[product.id] >= 100 && <span className="discount-tag">−10% applied</span>}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="pagination">
                <span>Showing {(productPage - 1) * productsPerPage + 1}–{Math.min(productPage * productsPerPage, visibleProducts.length)} of {visibleProducts.length}</span>
                <div className="pagination-controls">
                  <button disabled={productPage === 1} onClick={() => setProductPage((current) => current - 1)}>← Previous</button>
                  {Array.from({ length: productPageCount }, (_, index) => <button key={index + 1} className={productPage === index + 1 ? 'current-page' : ''} aria-label={`Page ${index + 1}`} onClick={() => setProductPage(index + 1)}>{index + 1}</button>)}
                  <button disabled={productPage === productPageCount} onClick={() => setProductPage((current) => current + 1)}>Next →</button>
                </div>
              </div>
              <div className="volume-note"><span className="note-star">✳</span><div><strong>Good things come in 100s.</strong><p>Order 100+ of one product and save 10% on that line.</p></div><span className="note-arrow">↗</span></div>
              <p className="illustration-credit">Illustrations © Takashi Mifune / <a href="https://www.irasutoya.com/p/terms.html" target="_blank" rel="noreferrer">Irasutoya terms</a></p>
            </section>

            <aside className="order-summary">
              <div className="summary-head"><div><span className="section-kicker">YOUR SELECTION</span><h2>Order summary <span className="item-count">{items.length}</span></h2></div><span className="summary-bag">↗</span></div>
              {items.length ? (
                <div className="summary-lines">
                  {items.map((item) => <div className="summary-item" key={item.id}>
                    <div className={`mini-art ${item.color}`}><ProductPlaceholder category={item.category} className="product-mini-illustration" /></div>
                    <div className="summary-item-detail"><strong>{item.name}</strong><span>{item.quantity} × {money(item.price)}{item.quantity >= 100 && <em>10% volume discount</em>}</span></div>
                    <strong className="line-total">{money(item.price * item.quantity * (item.quantity >= 100 ? 0.9 : 1))}</strong>
                  </div>)}
                </div>
              ) : <div className="empty-cart"><span className="empty-mark">＋</span><strong>Your order starts here</strong><p>Add products to see your quote take shape.</p></div>}
              <div className="summary-bottom">
                <div className="summary-math"><span>Subtotal</span><strong>{money(totals.subtotal)}</strong></div>
                <div className="summary-math discount-line"><span>Volume discount</span><strong>− {money(totals.discount)}</strong></div>
                <div className="summary-total"><span>Estimated total</span><strong>{money(totals.total)}</strong></div>
                <button className="primary-button" disabled={!items.length} onClick={() => { setSelectedQuote(null); setPage('checkout') }}>Review quote <span>→</span></button>
                <p className="tax-note">Taxes and shipping calculated separately.</p>
              </div>
            </aside>
          </div>
        )}

        {page === 'checkout' && (
          <section className="checkout-layout">
            <div className="checkout-main">
              <div className="section-top checkout-title">
                <div><span className="section-kicker">QUOTE BREAKDOWN</span><h2>{selectedQuote ? 'Saved quote details' : 'Everything in one place'}</h2></div>
                <button className="text-button" onClick={() => { setPage('order'); setSelectedQuote(null) }}>← {selectedQuote ? 'All quotes' : 'Back to products'}</button>
              </div>
              {displayedItems.length ? <div className="breakdown-table">
                <div className="table-head"><span>PRODUCT</span><span>UNIT PRICE</span><span>QUANTITY</span><span>LINE TOTAL</span></div>
                {displayedItems.map((item) => {
                  const discount = item.quantity >= 100
                  const lineSubtotal = item.price * item.quantity
                  return <div className="breakdown-row" key={item.id}>
                    <div className="breakdown-product"><div className={`mini-art ${item.color}`}><ProductPlaceholder category={item.category} className="product-mini-illustration" /></div><div><strong>{item.name}</strong><span>{item.detail}</span></div></div>
                    <span className="table-price">{money(item.price)}</span>
                    <span className="table-quantity">{item.quantity}</span>
                    <div className="table-total">{discount && <span>−10% · saves {money(lineSubtotal * 0.1)}</span>}<strong>{money(lineSubtotal * (discount ? 0.9 : 1))}</strong></div>
                  </div>
                })}
                <div className="breakdown-footer"><span>All prices in PHP · Shipping and taxes not included</span><span>{displayedItems.reduce((sum, item) => sum + item.quantity, 0)} total units</span></div>
              </div> : <div className="empty-checkout"><p>There are no products in this quote yet.</p><button className="text-button" onClick={() => setPage('order')}>Browse products →</button></div>}
              <div className="checkout-note"><span>✳</span><p><strong>Volume pricing, made simple.</strong><br />Every line with 100 or more units already includes its 10% discount.</p></div>
            </div>
            <aside className="checkout-side">
              <span className="section-kicker">QUOTE TOTAL</span>
              <div className="checkout-total">{money(displayedTotals.total)}</div>
              <p className="checkout-subtitle">Estimated total <span>PHP</span></p>
              <div className="total-divider" />
              <div className="summary-math"><span>Subtotal</span><strong>{money(displayedTotals.subtotal)}</strong></div>
              <div className="summary-math discount-line"><span>Volume discount</span><strong>− {money(displayedTotals.discount)}</strong></div>
              <div className="total-divider" />
              <div className="summary-math shipping-line"><span>Shipping & taxes</span><span>Calculated separately</span></div>
              {!selectedQuote && <div className="save-form"><label htmlFor="quote-name">QUOTE NAME <span>OPTIONAL</span></label><input id="quote-name" value={quoteName} onChange={(event) => setQuoteName(event.target.value)} placeholder="e.g. Acme spring launch" maxLength={60} /><button className="primary-button" disabled={!displayedItems.length} onClick={saveQuote}>Save this quote <span>→</span></button><p>Your quote is saved to this browser.</p></div>}
              {selectedQuote && <div className="saved-badge">✓ Saved {new Date(selectedQuote.date).toLocaleDateString()}</div>}
            </aside>
          </section>
        )}

        {page === 'saved' && (
          <section className="saved-page">
            <div className="section-top">
              <div><span className="section-kicker">YOUR WORKSPACE</span><h2>Quote library <span className="item-count">{savedQuotes.length}</span></h2></div>
              <button className="primary-button compact-button" onClick={startNewQuote}>New quote <span>＋</span></button>
            </div>
            {savedQuotes.length ? <div className="saved-list">
              <div className="saved-list-head"><span>QUOTE</span><span>DATE SAVED</span><span>ITEMS</span><span>EST. TOTAL</span><span /></div>
              {savedQuotes.map((quote) => {
                const savedItems = quote.items.map((item) => products.find((product) => product.id === item.id)).filter(Boolean)
                return <article className="saved-row" key={quote.id}>
                  <div className="saved-name"><span className="saved-icon">↗</span><div><strong>{quote.name}</strong><span>{savedItems.map((item) => item.name).join(', ')}</span></div></div>
                  <span>{new Date(quote.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  <span>{quote.items.length} products</span>
                  <strong>{money(quote.totals.total)}</strong>
                  <button className="open-quote" onClick={() => showQuote(quote)}>Open quote <span>→</span></button>
                </article>
              })}
            </div> : <div className="saved-empty"><span className="empty-mark">↗</span><h3>No saved quotes yet.</h3><p>Once you save a quote, it’ll be right here when you need it.</p><button className="primary-button compact-button" onClick={startNewQuote}>Build your first quote <span>→</span></button></div>}
          </section>
        )}
      </main>
    </div>
  )
}

export default App
