import './App.css'
import ProductCard from './components/ProductCard'
import { useState } from 'react'

function App() {
  const [search, setSearch] = useState('')
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1499,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      price: 999,
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
    },
    {
      id: 3,
      name: "Wireless Mouse",
      price: 499,
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 1999,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
    }
  ]

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )


  return (
    <div>
      <nav>
        <h2>ShopEase</h2>

        <div>
          <a href="#">Home</a>
          <a href="#">Product</a>
          <a href="#">Cart</a>
        </div>
      </nav>

      <main>
        <h1>Welcome to ShopEase</h1>

        <p>
          Discover amazing products at great prices.
        </p>

        <button>Explore Product</button>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <div className="product-list">
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
              />
            ))
          )}
        </div>
      </main>
    </div>
  )
}
export default App