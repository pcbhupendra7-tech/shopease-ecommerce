
import './App.css'
import { Link, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'

function App() {
  return (
    <div>
      <nav>
        <h2>ShopEase</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </div>
  )
}

export default App
