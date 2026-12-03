import React, { useEffect, useMemo, useState } from 'react'

const PRODUCT_PRICE_CENTS = 2400
const ORDER_STORAGE_KEY = 'offtrail-demo-order-v1'
const SIZES = ['S', 'M', 'L', 'XL']

const money = (cents) => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
}).format(cents / 100)

function ProductIllustration() {
  return (
    <svg className="tee-art" viewBox="0 0 620 620" role="img" aria-labelledby="tee-title tee-desc">
      <title id="tee-title">Plain white crewneck T-shirt</title>
      <desc id="tee-desc">A front view illustration of a blank white short-sleeve T-shirt.</desc>
      <defs>
        <filter id="shirt-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="5" dy="24" stdDeviation="16" floodColor="#1c2721" floodOpacity="0.15" />
        </filter>
        <linearGradient id="shirt-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffef9" />
          <stop offset="1" stopColor="#e8e5dc" />
        </linearGradient>
        <pattern id="map-grid" width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M38 0H0V38" fill="none" stroke="#596052" strokeOpacity=".12" strokeWidth="1" />
          <circle cx="0" cy="0" r="2" fill="#e94f2c" fillOpacity=".38" />
        </pattern>
      </defs>
      <rect x="24" y="20" width="572" height="572" rx="4" fill="url(#map-grid)" />
      <path d="M70 438c78-76 110 24 184-47s103 9 158-58 87-59 139-128" fill="none" stroke="#425746" strokeWidth="2" strokeDasharray="7 8" opacity=".7" />
      <circle cx="552" cy="205" r="9" fill="#e94f2c" />
      <circle cx="552" cy="205" r="18" fill="none" stroke="#e94f2c" strokeWidth="1" opacity=".55" />
      <g filter="url(#shirt-shadow)" transform="rotate(-3 310 315)">
        <path d="M219 104 151 126 78 211l72 62 43-40v244c73 22 161 22 234 0V233l43 40 72-62-73-85-68-22c-8 36-43 62-91 62s-83-26-91-62Z" fill="url(#shirt-fill)" stroke="#c9c8c0" strokeWidth="3" strokeLinejoin="round" />
        <path d="M219 104c8 36 43 62 91 62s83-26 91-62" fill="none" stroke="#c9c8c0" strokeWidth="4" />
        <path d="M150 273 183 237M470 273l-33-36M193 477c73 18 161 18 234 0" fill="none" stroke="#d3d1c7" strokeWidth="2" />
        <path d="M272 105c2 21 18 38 38 38s36-17 38-38" fill="none" stroke="#dad8ce" strokeWidth="2" />
      </g>
      <g transform="translate(60 64)">
        <path d="M22 0 44 42H0Z" fill="#d9f15f" stroke="#1c2721" strokeWidth="2" />
        <path d="M22 11v21M15 24l7 8 7-8" fill="none" stroke="#1c2721" strokeWidth="2" />
      </g>
      <text x="78" y="551" fill="#27372d" fontFamily="monospace" fontSize="12" letterSpacing="2">FIELD OBJECT 01 / UNMARKED</text>
      <text x="454" y="551" fill="#e94f2c" fontFamily="monospace" fontSize="12" letterSpacing="2">N 40° 44′</text>
    </svg>
  )
}

function SizeSelector({ value, onChange }) {
  return (
    <fieldset className="size-fieldset">
      <legend>Choose your size <span className="muted">— standard fit</span></legend>
      <div className="size-options">
        {SIZES.map((size) => (
          <label className={`size-option ${value === size ? 'is-selected' : ''}`} key={size}>
            <input
              type="radio"
              name="shirt-size"
              value={size}
              checked={value === size}
              onChange={() => onChange(size)}
            />
            <span>{size}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function QuantityStepper({ value, onChange }) {
  return (
    <div className="quantity-wrap">
      <span className="quantity-label" id="quantity-label">Quantity</span>
      <div className="quantity-control" aria-labelledby="quantity-label">
        <button type="button" aria-label="Remove one tee" onClick={() => onChange(Math.max(1, value - 1))}>−</button>
        <output aria-live="polite">{value}</output>
        <button type="button" aria-label="Add one tee" onClick={() => onChange(Math.min(10, value + 1))}>+</button>
      </div>
    </div>
  )
}

function OrderConfirmation({ order, onClear }) {
  return (
    <section className="confirmation" aria-live="polite" aria-labelledby="confirmation-title">
      <div className="confirmation-mark" aria-hidden="true">✓</div>
      <div className="confirmation-copy">
        <p className="eyebrow">FIELD NOTE SAVED</p>
        <h2 id="confirmation-title">Your demo order is on the map.</h2>
        <p className="confirmation-intro">This is a prototype confirmation. No shirt was purchased and no payment was collected.</p>
        <dl className="order-details">
          <div><dt>Reference</dt><dd>{order.reference}</dd></div>
          <div><dt>Route</dt><dd>Size {order.size} · Qty {order.quantity}</dd></div>
          <div><dt>Demo total</dt><dd>{money(order.totalCents)}</dd></div>
        </dl>
        <button type="button" className="text-button" onClick={onClear}>Clear demo order</button>
      </div>
    </section>
  )
}

export default function App() {
  const [size, setSize] = useState('M')
  const [quantity, setQuantity] = useState(1)
  const [order, setOrder] = useState(null)
  const [storageNotice, setStorageNotice] = useState('')
  const totalCents = useMemo(() => PRODUCT_PRICE_CENTS * quantity, [quantity])

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(ORDER_STORAGE_KEY)
      if (!saved) return
      const parsed = JSON.parse(saved)
      if (parsed?.reference && SIZES.includes(parsed.size) && Number.isInteger(parsed.totalCents)) {
        setOrder(parsed)
        setSize(parsed.size)
        setQuantity(parsed.quantity)
      }
    } catch {
      setStorageNotice('Saved demo order could not be read in this browser.')
    }
  }, [])

  function placeDemoOrder(event) {
    event.preventDefault()
    const referenceSuffix = globalThis.crypto?.randomUUID?.().slice(0, 8).toUpperCase()
      ?? Math.random().toString(36).slice(2, 10).toUpperCase()
    const nextOrder = {
      reference: `OT-${referenceSuffix}`,
      size,
      quantity,
      totalCents,
    }
    setOrder(nextOrder)
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(nextOrder))
      setStorageNotice('')
    } catch {
      setStorageNotice('This browser did not allow saving. The confirmation will remain until you leave this page.')
    }
  }

  function clearDemoOrder() {
    setOrder(null)
    setStorageNotice('Demo order cleared.')
    try {
      window.localStorage.removeItem(ORDER_STORAGE_KEY)
    } catch {
      // The on-screen demo remains usable when browser storage is disabled.
    }
  }

  return (
    <div className="site-shell">
      <div className="announcement"><span>FIELD NOTE 001</span><span>OFFTRAIL / SAMPLE STORE — CHECKOUT IS A DEMO</span><span>NO FIXED ROUTE ↗</span></div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Offtrail Goods home"><span className="wordmark-symbol" aria-hidden="true">↗</span> OFFTRAIL<span className="wordmark-small"> / GOODS</span></a>
        <nav aria-label="Main navigation">
          <a href="#the-tee">The tee</a>
          <a href="#field-notes">Field notes</a>
          <a className="nav-cart" href="#order">Your kit <span aria-hidden="true">↘</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="live-dot" /> THE EVERYWHERE TEE <span className="edition">/ 01</span></p>
            <h1 id="hero-title">Go your<br /><em>own way.</em></h1>
            <p className="hero-description">One plain white tee. Zero instructions. Made for the long way home, the wrong turn, and whatever comes next.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#the-tee">Find your fit <span aria-hidden="true">↓</span></a>
              <span className="price-note">DEMO PRICE <strong>$24</strong></span>
            </div>
            <div className="hero-footnote"><span>✳</span> SAMPLE PRODUCT INFO — VERIFY BEFORE REAL SALES</div>
          </div>
          <div className="hero-art-wrap">
            <div className="art-index">OBJECT 001<br />WHITE / UNMARKED</div>
            <ProductIllustration />
            <div className="art-caption"><span>FIG. 01</span><span>NO BADGE. NO BOUNDARIES.</span></div>
          </div>
        </section>

        <div className="ticker" aria-label="Brand notes">
          <div className="ticker-track"><span>WANDER LIGHT</span><b>✳</b><span>LEAVE THE SCRIPT</span><b>✳</b><span>TAKE THE LONG WAY</span><b>✳</b><span>WANDER LIGHT</span><b>✳</b><span>LEAVE THE SCRIPT</span><b>✳</b><span>TAKE THE LONG WAY</span><b>✳</b></div>
        </div>

        <section className="product-section" id="the-tee" aria-labelledby="product-title">
          <div className="product-intro">
            <p className="eyebrow">01 — THE OBJECT</p>
            <h2 id="product-title">The blank<br />is the point.</h2>
            <p>A clean white crewneck for people who would rather make their own mark. No loud logo. No made-up origin story. Just the tee, and whatever you do in it.</p>
            <a className="inline-link" href="#field-notes">Read the field notes <span aria-hidden="true">↗</span></a>
          </div>

          <div className="purchase-card" id="order">
            <div className="card-topline"><span>OFFTRAIL / 001</span><span>PROTOTYPE STORE</span></div>
            {order ? (
              <OrderConfirmation order={order} onClear={clearDemoOrder} />
            ) : (
              <form onSubmit={placeDemoOrder}>
                <div className="product-name-row"><div><p className="eyebrow">THE EVERYWHERE TEE</p><h3>Plain white.<br />Wide open.</h3></div><p className="product-price">$24<span> USD</span></p></div>
                <p className="demo-price-note">Sample demo price · no charge will be made</p>
                <SizeSelector value={size} onChange={setSize} />
                <div className="purchase-controls">
                  <QuantityStepper value={quantity} onChange={setQuantity} />
                  <div className="line-total"><span>DEMO TOTAL</span><strong>{money(totalCents)}</strong></div>
                </div>
                <button className="button button-orange place-order" type="submit">Place demo order <span aria-hidden="true">↗</span></button>
                <p className="checkout-disclaimer">Demo only. No payment, shipping, or personal details are collected.</p>
                {storageNotice && <p className="storage-notice" role="status">{storageNotice}</p>}
              </form>
            )}
            <div className="card-bottomline"><span>CHOOSE YOUR OWN ROUTE</span><span>✳</span></div>
          </div>
        </section>

        <section className="details-band" aria-label="Product notes">
          <div><span className="detail-number">A / FIT</span><h3>Start with your size.</h3><p>Sample size options: S–XL. Check the guide before choosing.</p></div>
          <div><span className="detail-number">B / MATERIAL</span><h3>Read the actual label.</h3><p>Fabric and care details are placeholders. Replace with the blank tee's real tag before a live launch.</p></div>
          <div><span className="detail-number">C / CHECKOUT</span><h3>Keep it transparent.</h3><p>The final total here is a demo item total. Shipping and tax are not modeled.</p></div>
        </section>

        <section className="field-notes" id="field-notes">
          <div className="notes-stamp" aria-hidden="true"><span>OFF</span><span>THE</span><span>MAP</span><b>✳</b></div>
          <div className="notes-copy"><p className="eyebrow">02 — THE FIELD NOTES</p><h2>No map<br />required.</h2><p>OFFTRAIL is a concept brand for going your own way. This prototype uses sample product details and a demo checkout to show the shopping flow. Before any real store launch, verify the fabric, fit, measurements, price, photos, and shipping terms against the actual shirt.</p><a className="inline-link" href="#top">Back to the top <span aria-hidden="true">↑</span></a></div>
          <div className="notes-coordinate">40° 44′ N<br />74° 10′ W<br /><span>START ANYWHERE</span></div>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-symbol" aria-hidden="true">↗</span> OFFTRAIL<span className="wordmark-small"> / GOODS</span></a><p>AN EXPLORATION IN KEEPING IT SIMPLE.<br />PROTOTYPE ONLY · NO REAL ORDERS.</p><a href="#top" className="top-link">BACK UP ↑</a></footer>
    </div>
  )
}
