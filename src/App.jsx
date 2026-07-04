import { Routes, Route } from 'react-router-dom'
import Headers from './commponents/Header/Header.jsx'
import Home from './Pages/Home/Home.jsx'
import Products from './Pages/Products/Products.jsx'
import Deals from './Pages/Deals/Deals.jsx'
import About from './Pages/About/About.jsx'
import './App.css'

function App() {
  return (
    <div className="main-container">
      <div className="Header-main">
        <Headers />
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App