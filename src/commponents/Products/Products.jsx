import "./Products.css";

function Products() {
  return (
    <div className="Products-section">
      <div className="Products-upper-Side">
        <div className="Products-upper-side-left-heading">Featured Products</div>
        <div className="Products-upper-side-right-heading">See All →</div>
      </div>
      <div className="all-products">
        <div className="products-name active">All</div>
        <div className="products-name">Electronics</div>
        <div className="products-name">Fashion</div>
        <div className="products-name">Gaming</div>
        <div className="products-name">Home</div>
      </div>
      <div className="Products-lower-Side">
        <div className="Products-lower-side-box">
          <div className="Products-lower-side-box-img-Cover">
            <div className="Products-lower-side-box-img">📱</div>
          </div>
          <div className="product-info">
            <p className="Products-lower-side-box-heading">Wireless Earbuds <span className="Products-lower-side-box-Product-Rating color">4.5 ★</span></p>
            <p className="Products-lower-side-box-Product-type">Electronics</p>
            <p className="Products-lower-side-box-Product-Discount-Price">Rs. 2,500</p>
            <p className="Products-lower-side-box-Product-Original-Price">Rs. 3,200</p>
          </div>
        </div>
        <div className="Products-lower-side-box">
          <div className="Products-lower-side-box-img-Cover">
            <div className="Products-lower-side-box-img">👟</div>
          </div>
          <div className="product-info">
            <p className="Products-lower-side-box-heading">Sports Shoes <span className="Products-lower-side-box-Product-Rating color">3.9 ★</span></p>
            <p className="Products-lower-side-box-Product-type">Fashion</p>
            <p className="Products-lower-side-box-Product-Discount-Price">Rs. 4,200</p>
            <p className="Products-lower-side-box-Product-Original-Price">Rs. 5,500</p>
          </div>
        </div>
        <div className="Products-lower-side-box">
          <div className="Products-lower-side-box-img-Cover">
            <div className="Products-lower-side-box-img">💻</div>
          </div>
          <div className="product-info">
            <p className="Products-lower-side-box-heading">Laptop Stand <span className="Products-lower-side-box-Product-Rating color">4.8 ★</span></p>
            <p className="Products-lower-side-box-Product-type">Accessories</p>
            <p className="Products-lower-side-box-Product-Discount-Price">Rs. 1,800</p>
            <p className="Products-lower-side-box-Product-Original-Price">Rs. 2,400</p>
          </div>
        </div>
        <div className="Products-lower-side-box">
          <div className="Products-lower-side-box-img-Cover">
            <div className="Products-lower-side-box-img">🎮</div>
          </div>
          <div className="product-info">
            <p className="Products-lower-side-box-heading">Gaming Mouse <span className="Products-lower-side-box-Product-Rating color">3.6 ★</span></p>
            <p className="Products-lower-side-box-Product-type">Gaming</p>
            <p className="Products-lower-side-box-Product-Discount-Price">Rs. 3,100</p>
            <p className="Products-lower-side-box-Product-Original-Price">Rs. 4,000</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;