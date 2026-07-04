import { useState } from 'react'
import './About.css'

const stats = [
  { number: '100+', label: 'Products', emoji: '📦' },
  { number: '50K+', label: 'Happy Customers', emoji: '😊' },
  { number: '4.9★', label: 'Average Rating', emoji: '⭐' },
  { number: '3+', label: 'Years Experience', emoji: '🏆' },
]

const team = [
  { name: 'Muhammad Sohail', role: 'Founder & CEO', emoji: '👨‍💼', desc: 'Visionary leader with passion for e-commerce' },
  { name: 'Saif-ul-rehman', role: 'Head of Products', emoji: '👨‍💻', desc: 'Expert in sourcing premium quality products' },
  { name: 'Sania Robab', role: 'Customer Support', emoji: '👩‍💼', desc: 'Dedicated to making customers happy 24/7' },
  { name: 'Umer farook', role: 'Marketing Lead', emoji: '👨‍🎨', desc: 'Creative mind behind our brand identity' },
]

const reviews = [
  { name: 'Usman R.', city: 'Lahore', rating: 5, text: 'Amazing store! Got my order in 2 days. Quality is top notch. Will definitely order again!', emoji: '👨' },
  { name: 'Fatima K.', city: 'Karachi', rating: 5, text: 'Best prices in Pakistan. Customer support is very responsive. Highly recommended!', emoji: '👩' },
  { name: 'Hassan M.', city: 'Islamabad', rating: 5, text: 'Ordered gaming setup and everything was perfect. Packaging was excellent too!', emoji: '👦' },
  { name: 'Ayesha S.', city: 'Multan', rating: 4, text: 'Great collection of products. Fast delivery and easy returns. Love this store!', emoji: '👧' },
  { name: 'Zain A.', city: 'Peshawar', rating: 5, text: 'SohailStore is my go-to for electronics. Always authentic products at best prices!', emoji: '🧑' },
  { name: 'Nadia T.', city: 'Faisalabad', rating: 5, text: 'Excellent experience! The quality exceeded my expectations. 100% recommended!', emoji: '👩‍🦱' },
]

const values = [
  { emoji: '✅', title: 'Quality First', desc: '100% authentic products sourced from verified suppliers' },
  { emoji: '🚀', title: 'Fast Delivery', desc: 'Same day dispatch with delivery across Pakistan' },
  { emoji: '💰', title: 'Best Prices', desc: 'Unbeatable prices with regular deals and discounts' },
  { emoji: '🔒', title: 'Secure Shopping', desc: '100% secure payments with buyer protection' },
  { emoji: '↩️', title: 'Easy Returns', desc: '7-day hassle-free return policy on all products' },
  { emoji: '🎧', title: '24/7 Support', desc: 'Round the clock customer support via chat and call' },
]

function About() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }
  }

  return (
    <div className="about-page">

      {/* Hero */}
      <div className="about-hero">
        <div className="about-hero-glow"></div>
        <div className="about-hero-content">
          <div className="about-tag">🏪 About Us</div>
          <h1 className="about-hero-title">We are <span className="about-grad">SohailStore</span></h1>
          <p className="about-hero-sub">Pakistan's most trusted online store — bringing you premium products at unbeatable prices since 2021</p>
        </div>
      </div>

      {/* Stats */}
      <div className="about-stats">
        {stats.map((s, i) => (
          <div className="about-stat-card" key={i}>
            <div className="about-stat-emoji">{s.emoji}</div>
            <div className="about-stat-num">{s.number}</div>
            <div className="about-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="about-section">
        <div className="story-grid">
          <div className="story-left">
            <div className="about-tag">📖 Our Story</div>
            <h2 className="story-title">From a Small Dream to <span className="about-grad">Pakistan's Favorite Store</span></h2>
            <p className="story-para">SohailStore was founded in 2021 with a simple mission — to provide Pakistani customers with access to premium quality products at prices that don't break the bank.</p>
            <p className="story-para">What started as a small online shop has grown into a trusted platform serving over 50,000 happy customers across Pakistan. We take pride in our fast delivery, authentic products, and exceptional customer service.</p>
            <p className="story-para">Our journey has been fueled by the trust of our customers and our passion for delivering the best shopping experience possible.</p>
            <div className="story-badges">
              <div className="story-badge">🏆 Top Rated Store 2023</div>
              <div className="story-badge">✅ Verified Seller</div>
              <div className="story-badge">🔒 Secure Payments</div>
            </div>
          </div>
          <div className="story-right">
            <div className="story-visual">
              <div className="story-emoji-big">🏪</div>
              <div className="story-float f1">📦</div>
              <div className="story-float f2">⭐</div>
              <div className="story-float f3">🚀</div>
              <div className="story-float f4">💎</div>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="about-section dark-section">
        <div className="section-header-center">
          <div className="about-tag">💡 Our Values</div>
          <h2 className="section-title-center">Why Choose <span className="about-grad">SohailStore?</span></h2>
        </div>
        <div className="values-grid">
          {values.map((v, i) => (
            <div className="value-card" key={i}>
              <div className="value-emoji">{v.emoji}</div>
              <h3 className="value-title">{v.title}</h3>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="about-section">
        <div className="section-header-center">
          <div className="about-tag">👥 Our Team</div>
          <h2 className="section-title-center">Meet the <span className="about-grad">Dream Team</span></h2>
        </div>
        <div className="team-grid">
          {team.map((member, i) => (
            <div className="team-card" key={i}>
              <div className="team-avatar">{member.emoji}</div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-desc">{member.desc}</p>
              <div className="team-socials">
                <span>💼</span>
                <span>🐦</span>
                <span>📧</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="about-section dark-section">
        <div className="section-header-center">
          <div className="about-tag">💬 Reviews</div>
          <h2 className="section-title-center">What Our <span className="about-grad">Customers Say</span></h2>
        </div>
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <div className="review-card" key={i}>
              <div className="review-top">
                <div className="review-avatar">{r.emoji}</div>
                <div>
                  <p className="review-name">{r.name}</p>
                  <p className="review-city">📍 {r.city}</p>
                </div>
                <div className="review-rating">{'⭐'.repeat(r.rating)}</div>
              </div>
              <p className="review-text">"{r.text}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <div className="about-section">
        <div className="contact-grid">
          <div className="contact-left">
            <div className="about-tag">📬 Contact Us</div>
            <h2 className="contact-title">Get In <span className="about-grad">Touch</span></h2>
            <p className="contact-sub">Have a question or need help? We're here 24/7!</p>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="info-icon">📧</span>
                <div>
                  <p className="info-label">Email</p>
                  <p className="info-value">muhammadsohailhassan420@gmail.com</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="info-icon">📱</span>
                <div>
                  <p className="info-label">Phone</p>
                  <p className="info-value">+92 321 6059376</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="info-icon">📍</span>
                <div>
                  <p className="info-label">Location</p>
                  <p className="info-value">Pakistan</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="info-icon">🕐</span>
                <div>
                  <p className="info-label">Support Hours</p>
                  <p className="info-value">24/7 Available</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-right">
            <div className="contact-form">
              {submitted && (
                <div className="success-msg">✅ Message sent successfully! We'll respond shortly.</div>
              )}
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    placeholder="Muhammad Sohail"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="sohail@gmail.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  placeholder="Write your message here..."
                  rows="5"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>
              <button className="submit-btn" onClick={handleSubmit}>
                🚀 Send Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="about-bottom-cta">
        <div className="cta-glow"></div>
        <h2>Ready to Start Shopping? 🛒</h2>
        <p>Join 50,000+ happy customers and discover amazing deals today!</p>
        <button className="cta-primary-btn">Shop Now</button>
      </div>

    </div>
  )
}

export default About