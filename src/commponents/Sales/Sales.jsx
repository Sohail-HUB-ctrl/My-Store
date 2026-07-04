import "./Sales.css";

function Sales() {
  return (
    <div className="Sales-main">
      <div className="sale-box">
        <div className="sale-content">
          <p className="sale-heading color">Special Ramadan Sale 🌙</p>
          <p className="sale-description">Up to <span className="color">50%</span> off on selected items — limited time only!</p>
        </div>
        <button className="Sales-button">Claim Offer</button>
      </div>
    </div>
  );
}

export default Sales;