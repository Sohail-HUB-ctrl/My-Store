import DashBords from '../../commponents/DashBord/DashBord.jsx'
import Category from '../../commponents/Category/Category.jsx'
import Products from '../../commponents/Products/Products.jsx'
import Offers from '../../commponents/Sales/Sales.jsx'
import Footer from '../../commponents/Footer/Footer.jsx'

function Home() {
  return (
    <div className="main-container">
      <div className="Dashboard">
        <DashBords />
      </div>
      <div className="Category">
        <Category />
      </div>
      <div className="Products">
        <Products />
      </div>
      <div className="Offers">
        <Offers />
      </div>
      <div className="Footer">
        <Footer />
      </div>
    </div>
  )
}

export default Home