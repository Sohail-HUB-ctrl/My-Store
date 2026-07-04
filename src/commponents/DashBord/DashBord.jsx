import './DashBord.css'

function DashBord() {
  return (
    <div className="dashboard">
      <div className="cover-left-DashBord">
        <div className="left-DashBord">
          <div className="spam">🔥 New Arrivals 2026</div>
          <h1 className="DashBord-left-heading white">Shop the <span className="color">Latest Trends</span><br />at Best Prices</h1>
          <p className="DashBord-left-para white">Pakistan's most trusted online store with <span className="color"> 10,000+ products</span> and fast delivery across the country.</p>
          <div className="left-DashBord-Buttons">
            <button className="DashBord-left-button">Shop Now</button>
            <button className="DashBord-right-button">View Details</button>
          </div>
          <div className="ratings">
            <h2 className="rating-headings">10K+ &ensp; 50K+ &ensp; &ensp;&ensp;<span className="color">4.9 ★</span></h2>
            <h5 className="rating-headings-bottom">Products &ensp; Customers &ensp; Rating</h5>
          </div>
        </div>
      </div>
      <div className="right-DashBord">
        <div className="cover-discount-box">
          <div className="discount-box">
            <div className="HeadPhone-img">🎧</div>
            <p className="right-DashBord-heading">Pro Headphones</p>
            <p className="Discount-price">RS. 8,500</p>
            <p className="Original-price">RS. 12,000</p>
            <p className="discount-logo"><span className="discount-logo-style">30% OFF</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashBord