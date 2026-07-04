import "./Category.css"

function Category() {
  return (
    <div className="Category-section">
      <div className="upper-Side">
        <div className="Category-upper-side-left-heading">Shop by Category</div>
        <div className="Category-upper-side-right-heading">See All →</div>
      </div>
      <div className="lower-Side">
        <div className="Category-lower-side-box">
          <div className="Category-lower-side-box-img">👕</div>
          <p className="Category-lower-side-box-heading">Clothes</p>
          <p className="Category-lower-side-box-para">1,234 items</p>
        </div>
        <div className="Category-lower-side-box">
          <div className="Category-lower-side-box-img">👟</div>
          <p className="Category-lower-side-box-heading">Shoes</p>
          <p className="Category-lower-side-box-para">2,340 items</p>
        </div>
        <div className="Category-lower-side-box">
          <div className="Category-lower-side-box-img">⌚</div>
          <p className="Category-lower-side-box-heading">Watches</p>
          <p className="Category-lower-side-box-para">567 items</p>
        </div>
        <div className="Category-lower-side-box">
          <div className="Category-lower-side-box-img">💻</div>
          <p className="Category-lower-side-box-heading">Electronics</p>
          <p className="Category-lower-side-box-para">1,890 items</p>
        </div>
        <div className="Category-lower-side-box">
          <div className="Category-lower-side-box-img">👜</div>
          <p className="Category-lower-side-box-heading">Bags</p>
          <p className="Category-lower-side-box-para">789 items</p>
        </div>
      </div>
    </div>
  )
}

export default Category