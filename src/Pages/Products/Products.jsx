import { useState } from 'react'
import './Products.css'

const allProducts = [
  { id: 1, name: 'Wireless Earbuds Pro', price: 2500, original: 3200, rating: 4.8, category: 'Electronics', emoji: '🎧', badge: 'Best Seller' },
  { id: 2, name: 'Gaming Mouse X1', price: 3100, original: 4000, rating: 4.6, category: 'Gaming', emoji: '🖱️', badge: 'Hot' },
  { id: 3, name: 'Sports Shoes Ultra', price: 4200, original: 5500, rating: 4.5, category: 'Fashion', emoji: '👟', badge: 'New' },
  { id: 4, name: 'Laptop Stand Pro', price: 1800, original: 2400, rating: 4.9, category: 'Accessories', emoji: '💻', badge: 'Top Rated' },
  { id: 5, name: 'Smart Watch Series 5', price: 8500, original: 12000, rating: 4.7, category: 'Electronics', emoji: '⌚', badge: '30% OFF' },
  { id: 6, name: 'Mechanical Keyboard', price: 5500, original: 7000, rating: 4.8, category: 'Gaming', emoji: '⌨️', badge: 'Hot' },
  { id: 7, name: 'Running Jacket', price: 2800, original: 3500, rating: 4.3, category: 'Fashion', emoji: '🧥', badge: 'New' },
  { id: 8, name: 'Wireless Charger', price: 1500, original: 2000, rating: 4.6, category: 'Accessories', emoji: '🔋', badge: 'Sale' },
  { id: 9, name: 'RGB Gaming Headset', price: 4500, original: 6000, rating: 4.7, category: 'Gaming', emoji: '🎮', badge: 'Best Seller' },
  { id: 10, name: 'Sunglasses Elite', price: 1200, original: 1800, rating: 4.4, category: 'Fashion', emoji: '🕶️', badge: 'Trending' },
  { id: 11, name: 'Bluetooth Speaker', price: 3500, original: 4500, rating: 4.8, category: 'Electronics', emoji: '🔊', badge: 'Hot' },
  { id: 12, name: 'Phone Case Premium', price: 800, original: 1200, rating: 4.5, category: 'Accessories', emoji: '📱', badge: 'Sale' },
  { id: 13, name: 'Gaming Chair Pro', price: 18000, original: 25000, rating: 4.9, category: 'Gaming', emoji: '🪑', badge: 'Top Rated' },
  { id: 14, name: 'Leather Wallet', price: 1500, original: 2000, rating: 4.3, category: 'Fashion', emoji: '👜', badge: 'New' },
  { id: 15, name: 'Smart LED Bulb', price: 600, original: 900, rating: 4.4, category: 'Electronics', emoji: '💡', badge: 'Sale' },
  ]

const categories = ['All', 'Electronics', 'Gaming', 'Fashion', 'Accessories']

const badgeColors = {
  'Best Seller': '#f4a800',
  'Hot': '#ff4444',
  'New': '#2ed573',
  'Top Rated': '#667eea',
  'Sale': '#ff6b9d',
  'Trending': '#a78bfa',
  '30% OFF': '#ff4444',
}

function Products() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [wishlist, setWishlist] = useState([])
  const [addedToCart, setAddedToCart] = useState([])

  const filtered = activeCategory === 'All'
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory)

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const handleCart = (id) => {
    setAddedToCart(prev => [...prev, id])
    setTimeout(() => setAddedToCart(prev => prev.filter(i => i !== id)), 1500)
  }

  const discount = (original, price) => Math.round(((original - price) / original) * 100)

  return (
    <div className="products-page">

      {/* Hero Banner */}
      <div className="products-hero">
        <div className="hero-glow"></div>
        <h1 className="products-hero-title">Our <span className="grad-text">Products</span></h1>
        <p className="products-hero-sub">Discover {allProducts.length}+ premium products at unbeatable prices</p>
        <div className="hero-stats-row">
          <div className="hero-stat"><span className="stat-n">100+</span><span className="stat-l">Products</span></div>
          <div className="hero-stat"><span className="stat-n">50K+</span><span className="stat-l">Customers</span></div>
          <div className="hero-stat"><span className="stat-n">4.9★</span><span className="stat-l">Rating</span></div>
          <div className="hero-stat"><span className="stat-n">Free</span><span className="stat-l">Delivery</span></div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-section">
        <div className="filter-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <p className="results-count">{filtered.length} products found</p>
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {filtered.map((product, index) => (
          <div
            className="product-card-3d"
            key={product.id}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="card-inner">
              <div
                className="product-badge"
                style={{ background: badgeColors[product.badge] }}
              >
                {product.badge}
              </div>

              <button
                className={`wishlist-btn ${wishlist.includes(product.id) ? 'wishlisted' : ''}`}
                onClick={() => toggleWishlist(product.id)}
              >
                {wishlist.includes(product.id) ? '❤️' : '🤍'}
              </button>

              <div className="card-img-wrap">
                <div className="card-img">{product.emoji}</div>
                <div className="card-glow"></div>
              </div>

              <div className="card-info">
                <div className="card-top-row">
                  <p className="card-name">{product.name}</p>
                  <p className="card-rating">⭐ {product.rating}</p>
                </div>
                <p className="card-category">{product.category}</p>
                <div className="card-price-row">
                  <div>
                    <p className="card-price">Rs. {product.price.toLocaleString()}</p>
                    <p className="card-original">Rs. {product.original.toLocaleString()}</p>
                  </div>
                  <span className="card-discount">-{discount(product.original, product.price)}%</span>
                </div>
                <button
                  className={`add-cart-btn ${addedToCart.includes(product.id) ? 'added' : ''}`}
                  onClick={() => handleCart(product.id)}
                >
                  {addedToCart.includes(product.id) ? '✅ Added!' : '🛒 Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Banner */}
      <div className="bottom-banner">
        <h2>Can't find what you're looking for?</h2>
        <p>Contact us and we'll source it for you!</p>
        <button className="bottom-banner-btn">Contact Us</button>
      </div>

    </div>
  )
}

export default Products