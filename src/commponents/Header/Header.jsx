import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="Store-name">
        <h2 className='main-heading'>Sohail <span className='store-name-style'>Store</span></h2>
      </div>
      <div className="pages">
        <Link className='navigations-pages' to="/">Home</Link>
        <Link className='navigations-pages' to="/products">Products</Link>
        <Link className='navigations-pages' to="/deals">Deals</Link>
        <Link className='navigations-pages' to="/about">About</Link>
      </div>
      <div className="searchbar">
        <input type="text" placeholder='Search for products..' className='search-bar' />
        <button className='cart-button'>Cart <span className='button-number'>3</span></button>
      </div>
    </header>
  )
}

export default Header