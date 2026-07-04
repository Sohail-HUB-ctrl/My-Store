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
  { id: 16, name: 'Webcam HD Pro', price: 4000, original: 5500, rating: 4.6, category: 'Electronics', emoji: '📷', badge: 'Hot' },
  { id: 17, name: 'Gym Gloves', price: 900, original: 1300, rating: 4.2, category: 'Fashion', emoji: '🧤', badge: 'New' },
  { id: 18, name: 'USB Hub 7-Port', price: 1200, original: 1600, rating: 4.5, category: 'Accessories', emoji: '🔌', badge: 'Sale' },
  { id: 19, name: 'Gaming Monitor 27"', price: 35000, original: 45000, rating: 4.9, category: 'Gaming', emoji: '🖥️', badge: 'Best Seller' },
  { id: 20, name: 'Sneakers Limited', price: 6500, original: 9000, rating: 4.7, category: 'Fashion', emoji: '👠', badge: 'Trending' },
  { id: 21, name: 'Noise Cancel Buds', price: 5500, original: 7500, rating: 4.8, category: 'Electronics', emoji: '🎵', badge: 'Top Rated' },
  { id: 22, name: 'Mouse Pad XXL', price: 700, original: 1000, rating: 4.4, category: 'Gaming', emoji: '🖱️', badge: 'Sale' },
  { id: 23, name: 'Backpack Travel Pro', price: 3200, original: 4200, rating: 4.6, category: 'Accessories', emoji: '🎒', badge: 'Hot' },
  { id: 24, name: 'Smart Ring Fitness', price: 7500, original: 10000, rating: 4.5, category: 'Electronics', emoji: '💍', badge: 'New' },
  { id: 25, name: 'Denim Jacket Cool', price: 3800, original: 5000, rating: 4.3, category: 'Fashion', emoji: '🧣', badge: 'Trending' },
  { id: 26, name: 'Portable SSD 1TB', price: 9500, original: 13000, rating: 4.8, category: 'Electronics', emoji: '💾', badge: 'Hot' },
  { id: 27, name: 'Gaming Joystick', price: 2500, original: 3500, rating: 4.5, category: 'Gaming', emoji: '🕹️', badge: 'New' },
  { id: 28, name: 'Leather Belt Premium', price: 1100, original: 1500, rating: 4.2, category: 'Fashion', emoji: '👔', badge: 'Sale' },
  { id: 29, name: 'Laptop Sleeve 15"', price: 1300, original: 1800, rating: 4.6, category: 'Accessories', emoji: '🗂️', badge: 'Sale' },
  { id: 30, name: 'Smart Doorbell', price: 5500, original: 7500, rating: 4.7, category: 'Electronics', emoji: '🔔', badge: 'Hot' },
  { id: 31, name: 'PS5 Controller', price: 12000, original: 16000, rating: 4.9, category: 'Gaming', emoji: '🎯', badge: 'Best Seller' },
  { id: 32, name: 'Formal Shoes', price: 4500, original: 6000, rating: 4.4, category: 'Fashion', emoji: '👞', badge: 'New' },
  { id: 33, name: 'Cable Organizer', price: 500, original: 800, rating: 4.3, category: 'Accessories', emoji: '🪢', badge: 'Sale' },
  { id: 34, name: 'Mini Projector', price: 15000, original: 20000, rating: 4.7, category: 'Electronics', emoji: '📽️', badge: 'Top Rated' },
  { id: 35, name: 'VR Headset Lite', price: 22000, original: 30000, rating: 4.8, category: 'Gaming', emoji: '🥽', badge: 'Hot' },
  { id: 36, name: 'Hoodie Premium', price: 2500, original: 3500, rating: 4.5, category: 'Fashion', emoji: '👕', badge: 'Trending' },
  { id: 37, name: 'Desk Lamp LED', price: 1800, original: 2500, rating: 4.6, category: 'Accessories', emoji: '🪔', badge: 'Sale' },
  { id: 38, name: 'Smart Thermostat', price: 8000, original: 11000, rating: 4.7, category: 'Electronics', emoji: '🌡️', badge: 'New' },
  { id: 39, name: 'Gaming Glasses', price: 2200, original: 3000, rating: 4.4, category: 'Gaming', emoji: '👓', badge: 'New' },
  { id: 40, name: 'Tracksuit Pro', price: 3500, original: 4800, rating: 4.3, category: 'Fashion', emoji: '🩱', badge: 'Sale' },
  { id: 41, name: 'Tripod Flexible', price: 1600, original: 2200, rating: 4.5, category: 'Accessories', emoji: '📸', badge: 'Hot' },
  { id: 42, name: 'Smart Plug WiFi', price: 1200, original: 1700, rating: 4.6, category: 'Electronics', emoji: '🔌', badge: 'Sale' },
  { id: 43, name: 'Racing Wheel Pro', price: 18000, original: 25000, rating: 4.8, category: 'Gaming', emoji: '🏎️', badge: 'Top Rated' },
  { id: 44, name: 'Cargo Pants', price: 2800, original: 3800, rating: 4.2, category: 'Fashion', emoji: '👖', badge: 'New' },
  { id: 45, name: 'Phone Ring Holder', price: 300, original: 500, rating: 4.4, category: 'Accessories', emoji: '💎', badge: 'Sale' },
  { id: 46, name: 'Air Purifier Mini', price: 6500, original: 9000, rating: 4.7, category: 'Electronics', emoji: '🌬️', badge: 'Hot' },
  { id: 47, name: 'Gaming Desk XL', price: 25000, original: 35000, rating: 4.9, category: 'Gaming', emoji: '🪞', badge: 'Best Seller' },
  { id: 48, name: 'Cap Streetwear', price: 800, original: 1200, rating: 4.3, category: 'Fashion', emoji: '🧢', badge: 'Trending' },
  { id: 49, name: 'Screen Cleaner Kit', price: 400, original: 650, rating: 4.5, category: 'Accessories', emoji: '🧽', badge: 'Sale' },
  { id: 50, name: 'Robot Vacuum', price: 18000, original: 25000, rating: 4.8, category: 'Electronics', emoji: '🤖', badge: 'Hot' },
  { id: 51, name: 'Steering Wheel Stand', price: 8000, original: 11000, rating: 4.6, category: 'Gaming', emoji: '🎰', badge: 'New' },
  { id: 52, name: 'Sneakers Classic', price: 3500, original: 4800, rating: 4.4, category: 'Fashion', emoji: '👟', badge: 'Sale' },
  { id: 53, name: 'Tablet Stand', price: 900, original: 1300, rating: 4.5, category: 'Accessories', emoji: '📲', badge: 'Sale' },
  { id: 54, name: 'Smart TV 43"', price: 55000, original: 75000, rating: 4.9, category: 'Electronics', emoji: '📺', badge: 'Best Seller' },
  { id: 55, name: 'Gaming Mousepad RGB', price: 1500, original: 2000, rating: 4.7, category: 'Gaming', emoji: '🌈', badge: 'Hot' },
  { id: 56, name: 'Bomber Jacket', price: 4500, original: 6000, rating: 4.5, category: 'Fashion', emoji: '🥋', badge: 'New' },
  { id: 57, name: 'Selfie Ring Light', price: 2000, original: 2800, rating: 4.6, category: 'Accessories', emoji: '💫', badge: 'Hot' },
  { id: 58, name: 'Drone Mini Pro', price: 12000, original: 17000, rating: 4.7, category: 'Electronics', emoji: '🚁', badge: 'Top Rated' },
  { id: 59, name: 'Gaming Keyboard RGB', price: 6500, original: 9000, rating: 4.8, category: 'Gaming', emoji: '⌨️', badge: 'Best Seller' },
  { id: 60, name: 'Formal Shirt', price: 1800, original: 2500, rating: 4.3, category: 'Fashion', emoji: '👔', badge: 'Sale' },
  { id: 61, name: 'Power Bank 20000mAh', price: 3500, original: 4800, rating: 4.7, category: 'Accessories', emoji: '🔋', badge: 'Hot' },
  { id: 62, name: 'Smart Speaker', price: 7500, original: 10000, rating: 4.8, category: 'Electronics', emoji: '🔉', badge: 'Top Rated' },
  { id: 63, name: 'Flight Stick Pro', price: 9000, original: 13000, rating: 4.6, category: 'Gaming', emoji: '✈️', badge: 'New' },
  { id: 64, name: 'Joggers Slim Fit', price: 1800, original: 2500, rating: 4.2, category: 'Fashion', emoji: '🩲', badge: 'Sale' },
  { id: 65, name: 'Laptop Cooling Pad', price: 2200, original: 3000, rating: 4.5, category: 'Accessories', emoji: '❄️', badge: 'Sale' },
  { id: 66, name: 'Smart Glasses AR', price: 28000, original: 38000, rating: 4.8, category: 'Electronics', emoji: '🥽', badge: 'New' },
  { id: 67, name: 'Xbox Controller', price: 10000, original: 14000, rating: 4.9, category: 'Gaming', emoji: '🎮', badge: 'Best Seller' },
  { id: 68, name: 'Kurta Stitched', price: 2200, original: 3000, rating: 4.4, category: 'Fashion', emoji: '👘', badge: 'Trending' },
  { id: 69, name: 'Earphone Wired', price: 600, original: 900, rating: 4.3, category: 'Accessories', emoji: '🎵', badge: 'Sale' },
  { id: 70, name: 'Smart Refrigerator', price: 85000, original: 110000, rating: 4.9, category: 'Electronics', emoji: '🧊', badge: 'Top Rated' },
  { id: 71, name: 'Sim Racing Pedals', price: 12000, original: 17000, rating: 4.7, category: 'Gaming', emoji: '🏁', badge: 'Hot' },
  { id: 72, name: 'Tie Premium', price: 900, original: 1300, rating: 4.2, category: 'Fashion', emoji: '👔', badge: 'New' },
  { id: 73, name: 'Monitor Light Bar', price: 2500, original: 3500, rating: 4.6, category: 'Accessories', emoji: '💡', badge: 'Hot' },
  { id: 74, name: 'Smart Washing Machine', price: 65000, original: 85000, rating: 4.8, category: 'Electronics', emoji: '🌀', badge: 'Best Seller' },
  { id: 75, name: 'Nintendo Switch', price: 45000, original: 60000, rating: 4.9, category: 'Gaming', emoji: '🎯', badge: 'Top Rated' },
  { id: 76, name: 'Sweatshirt Oversized', price: 2200, original: 3000, rating: 4.4, category: 'Fashion', emoji: '👕', badge: 'Trending' },
  { id: 77, name: 'Keyboard Wrist Rest', price: 800, original: 1200, rating: 4.4, category: 'Accessories', emoji: '🤲', badge: 'Sale' },
  { id: 78, name: 'Smart AC Remote', price: 2000, original: 2800, rating: 4.5, category: 'Electronics', emoji: '❄️', badge: 'New' },
  { id: 79, name: 'Gaming Backpack', price: 4500, original: 6000, rating: 4.7, category: 'Gaming', emoji: '🎒', badge: 'Hot' },
  { id: 80, name: 'Linen Trousers', price: 2500, original: 3400, rating: 4.3, category: 'Fashion', emoji: '👖', badge: 'New' },
  { id: 81, name: 'Car Phone Mount', price: 700, original: 1000, rating: 4.5, category: 'Accessories', emoji: '🚗', badge: 'Sale' },
  { id: 82, name: 'Smart Microwave', price: 22000, original: 30000, rating: 4.7, category: 'Electronics', emoji: '♨️', badge: 'Hot' },
  { id: 83, name: 'Game Capture Card', price: 8500, original: 12000, rating: 4.8, category: 'Gaming', emoji: '📹', badge: 'Top Rated' },
  { id: 84, name: 'Scarf Wool Premium', price: 1200, original: 1700, rating: 4.3, category: 'Fashion', emoji: '🧣', badge: 'Sale' },
  { id: 85, name: 'AirTag Wallet', price: 1500, original: 2000, rating: 4.6, category: 'Accessories', emoji: '👛', badge: 'New' },
  { id: 86, name: 'Smart Doorlock', price: 12000, original: 17000, rating: 4.8, category: 'Electronics', emoji: '🔐', badge: 'Hot' },
  { id: 87, name: 'Gaming Glasses Blue', price: 1800, original: 2500, rating: 4.5, category: 'Gaming', emoji: '🔵', badge: 'New' },
  { id: 88, name: 'Ethnic Dress', price: 3200, original: 4500, rating: 4.4, category: 'Fashion', emoji: '👗', badge: 'Trending' },
  { id: 89, name: 'Portable Fan USB', price: 800, original: 1200, rating: 4.3, category: 'Accessories', emoji: '🌀', badge: 'Sale' },
  { id: 90, name: 'Smart Scale BMI', price: 3500, original: 5000, rating: 4.6, category: 'Electronics', emoji: '⚖️', badge: 'New' },
  { id: 91, name: 'Arcade Stick Pro', price: 7500, original: 10000, rating: 4.7, category: 'Gaming', emoji: '🕹️', badge: 'Hot' },
  { id: 92, name: 'Shalwar Kameez', price: 2800, original: 3800, rating: 4.5, category: 'Fashion', emoji: '🩴', badge: 'Trending' },
  { id: 93, name: 'Webcam Cover Slide', price: 200, original: 400, rating: 4.4, category: 'Accessories', emoji: '🔏', badge: 'Sale' },
  { id: 94, name: 'Smart Fan Ceiling', price: 15000, original: 20000, rating: 4.8, category: 'Electronics', emoji: '💨', badge: 'Best Seller' },
  { id: 95, name: 'Gaming Headphone Stand', price: 2000, original: 2800, rating: 4.6, category: 'Gaming', emoji: '🎧', badge: 'New' },
  { id: 96, name: 'Sandals Comfort', price: 1500, original: 2200, rating: 4.3, category: 'Fashion', emoji: '🩴', badge: 'Sale' },
  { id: 97, name: 'Laptop Sticker Pack', price: 300, original: 500, rating: 4.5, category: 'Accessories', emoji: '🎨', badge: 'Sale' },
  { id: 98, name: 'Smart Blood Pressure', price: 5500, original: 7500, rating: 4.7, category: 'Electronics', emoji: '❤️', badge: 'Top Rated' },
  { id: 99, name: 'PS5 Gaming Bundle', price: 95000, original: 125000, rating: 4.9, category: 'Gaming', emoji: '🏆', badge: 'Best Seller' },
  { id: 100, name: 'Winter Coat Luxury', price: 8500, original: 12000, rating: 4.6, category: 'Fashion', emoji: '🧥', badge: 'Trending' },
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