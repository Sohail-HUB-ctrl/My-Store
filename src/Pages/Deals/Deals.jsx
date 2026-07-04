import { useState, useEffect } from 'react'
import './Deals.css'

const flashDeals = [
  { id: 1, name: 'AirPods Pro Max', price: 15000, original: 25000, emoji: '🎧', rating: 4.9, sold: 234, total: 300 },
  { id: 2, name: 'Gaming Monitor 27"', price: 28000, original: 45000, emoji: '🖥️', rating: 4.8, sold: 189, total: 250 },
  { id: 3, name: 'Smart Watch Ultra', price: 6500, original: 12000, emoji: '⌚', rating: 4.7, sold: 312, total: 400 },
  { id: 4, name: 'PS5 Controller', price: 8500, original: 14000, emoji: '🎮', rating: 4.9, sold: 145, total: 200 },
  { id: 5, name: 'Drone Mini Pro', price: 9000, original: 17000, emoji: '🚁', rating: 4.6, sold: 78, total: 150 },
  { id: 6, name: 'Robot Vacuum Pro', price: 12000, original: 22000, emoji: '🤖', rating: 4.8, sold: 201, total: 280 },
]

const coupons = [
  { code: 'SOHAIL10', discount: '10% OFF', desc: 'On all Electronics', color: '#667eea', min: 'Min Rs. 2,000' },
  { code: 'GAME20', discount: '20% OFF', desc: 'On all Gaming products', color: '#a78bfa', min: 'Min Rs. 3,000' },
  { code: 'FASHION15', discount: '15% OFF', desc: 'On all Fashion items', color: '#ec4899', min: 'Min Rs. 1,500' },
  { code: 'NEWUSER25', discount: '25% OFF', desc: 'For new users only', color: '#2ed573', min: 'First order only' },
  { code: 'RAMADAN30', discount: '30% OFF', desc: 'Ramadan special deal', color: '#f4a800', min: 'Min Rs. 5,000' },
  { code: 'FREESHIP', discount: 'FREE', desc: 'Free shipping on order', color: '#ff6b6b', min: 'Min Rs. 1,000' },
]

const megaDeals = [
  { id: 1, name: 'Nintendo Switch Bundle', price: 38000, original: 60000, emoji: '🎯', badge: '37% OFF', category: 'Gaming' },
  { id: 2, name: 'iPhone 15 Case Premium', price: 800, original: 1500, emoji: '📱', badge: '47% OFF', category: 'Accessories' },
  { id: 3, name: 'Smart TV 55"', price: 75000, original: 120000, emoji: '📺', badge: '38% OFF', category: 'Electronics' },
  { id: 4, name: 'Leather Jacket', price: 5500, original: 9000, emoji: '🧥', badge: '39% OFF', category: 'Fashion' },
  { id: 5, name: 'Gaming Chair Pro', price: 15000, original: 25000, emoji: '🪑', badge: '40% OFF', category: 'Gaming' },
  { id: 6, name: 'Wireless Keyboard', price: 3500, original: 6000, emoji: '⌨️', badge: '42% OFF', category: 'Electronics' },
  { id: 7, name: 'Sneakers Limited Ed.', price: 4500, original: 8000, emoji: '👟', badge: '44% OFF', category: 'Fashion' },
  { id: 8, name: 'Portable SSD 2TB', price: 12000, original: 20000, emoji: '💾', badge: '40% OFF', category: 'Electronics' },
]

function CountDown() {
  const [time, setTime] = useState({ h: 5, m: 43, s: 21 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev
        s--
        if (s < 0) { s = 59; m-- }
        if (m < 0) { m = 59; h-- }
        if (h < 0) { h = 23; m = 59; s = 59 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const pad = n => String(n).padStart(2, '0')

  return (
    <div className="countdown-row">
      <div className="countdown-box"><span className="cd-num">{pad(time.h)}</span><span className="cd-label">Hours</span></div>
      <span className="cd-colon">:</span>
      <div className="countdown-box"><span className="cd-num">{pad(time.m)}</span><span className="cd-label">Mins</span></div>
      <span className="cd-colon">:</span>
      <div className="countdown-box"><span className="cd-num">{pad(time.s)}</span><span className="cd-label">Secs</span></div>
    </div>
  )
}

function Deals() {
  const [copied, setCopied] = useState('')
  const [addedCart, setAddedCart] = useState([])

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code)
    setCopied(code)
    setTimeout(() => setCopied(''), 2000)
  }

  const handleCart = (id) => {
    setAddedCart(prev => [...prev, id])
    setTimeout(() => setAddedCart(prev => prev.filter(i => i !== id)), 1500)
  }

  const discount = (o, p) => Math.round(((o - p) / o) * 100)

  return (
    <div className="deals-page">

      {/* Hero */}
      <div className="deals-hero">
        <div className="deals-hero-glow"></div>
        <div className="deals-hero-content">
          <div className="deals-tag">🔥 Limited Time Offers</div>
          <h1 className="deals-hero-title">Today's Best <span className="deals-grad">Deals</span></h1>
          <p className="deals-hero-sub">Unbeatable prices for a limited time — don't miss out!</p>
          <CountDown />
        </div>
      </div>

      {/* Flash Sales */}
      <div className="deals-section">
        <div className="section-header">
          <div className="section-left">
            <h2 className="section-title">⚡ Flash Sales</h2>
            <p className="section-sub">Hurry up! Stock is limited</p>
          </div>
          <button className="see-all-btn">See All →</button>
        </div>
        <div className="flash-grid">
          {flashDeals.map(item => (
            <div className="flash-card" key={item.id}>
              <div className="flash-badge">⚡ FLASH</div>
              <div className="flash-img">{item.emoji}</div>
              <p className="flash-name">{item.name}</p>
              <p className="flash-rating">⭐ {item.rating}</p>
              <p className="flash-price">Rs. {item.price.toLocaleString()}</p>
              <p className="flash-original">Rs. {item.original.toLocaleString()}</p>
              <div className="flash-discount-badge">-{discount(item.original, item.price)}% OFF</div>
              <div className="progress-wrap">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${(item.sold / item.total) * 100}%` }}
                  ></div>
                </div>
                <p className="progress-text">🔥 {item.sold} sold of {item.total}</p>
              </div>
              <button
                className={`flash-btn ${addedCart.includes(item.id) ? 'added' : ''}`}
                onClick={() => handleCart(item.id)}
              >
                {addedCart.includes(item.id) ? '✅ Added!' : '🛒 Grab Deal'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Coupon Codes */}
      <div className="deals-section">
        <div className="section-header">
          <div className="section-left">
            <h2 className="section-title">🎟️ Coupon Codes</h2>
            <p className="section-sub">Copy & apply at checkout</p>
          </div>
        </div>
        <div className="coupons-grid">
          {coupons.map((c, i) => (
            <div className="coupon-card" key={i} style={{ '--c-color': c.color }}>
              <div className="coupon-left">
                <div className="coupon-discount" style={{ color: c.color }}>{c.discount}</div>
                <div className="coupon-desc">{c.desc}</div>
                <div className="coupon-min">{c.min}</div>
              </div>
              <div className="coupon-divider">
                <div className="circle top"></div>
                <div className="dashes"></div>
                <div className="circle bottom"></div>
              </div>
              <div className="coupon-right">
                <div className="coupon-code">{c.code}</div>
                <button
                  className={`copy-btn ${copied === c.code ? 'copied' : ''}`}
                  onClick={() => handleCopy(c.code)}
                  style={{ borderColor: c.color, color: copied === c.code ? '#2ed573' : c.color }}
                >
                  {copied === c.code ? '✅ Copied!' : '📋 Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mega Deals */}
      <div className="deals-section">
        <div className="section-header">
          <div className="section-left">
            <h2 className="section-title">💎 Mega Deals</h2>
            <p className="section-sub">Best prices of the season</p>
          </div>
          <button className="see-all-btn">See All →</button>
        </div>
        <div className="mega-grid">
          {megaDeals.map(item => (
            <div className="mega-card" key={item.id}>
              <div className="mega-badge">{item.badge}</div>
              <div className="mega-img">{item.emoji}</div>
              <div className="mega-info">
                <p className="mega-category">{item.category}</p>
                <p className="mega-name">{item.name}</p>
                <div className="mega-price-row">
                  <p className="mega-price">Rs. {item.price.toLocaleString()}</p>
                  <p className="mega-original">Rs. {item.original.toLocaleString()}</p>
                </div>
                <button
                  className={`mega-btn ${addedCart.includes(item.id + 100) ? 'added' : ''}`}
                  onClick={() => handleCart(item.id + 100)}
                >
                  {addedCart.includes(item.id + 100) ? '✅ Added!' : '🛒 Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="deals-bottom-cta">
        <div className="cta-glow"></div>
        <h2>🌙 Ramadan Special Sale</h2>
        <p>Up to 50% off on selected items — limited time only!</p>
        <div className="cta-btns">
          <button className="cta-btn-primary">Shop Now</button>
          <button className="cta-btn-secondary">View All Deals</button>
        </div>
      </div>

    </div>
  )
}

export default Deals