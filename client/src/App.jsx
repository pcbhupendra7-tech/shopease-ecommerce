import './App.css'
import ProductCard from './components/ProductCard'
import { useState } from 'react'

function App() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setselectedCategory] = useState('All')
  const categories = ['All', 'Audio', 'Accessories']
  const [sortOrder, setSortOrder] = useState('defaullt')
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1499,
      category: "Audio",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      price: 999,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
    },
    {
      id: 3,
      name: "Wireless Mouse",
      price: 499,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 1999,
      category: "Audio",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
    }
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())

    const matchesCategory = selectedCategory === 'All' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory

  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'low-to-high') {
      return a.price - b.price
    }

    if (sortOrder === 'high-to-low') {
      return b.price - a.price
    }

    return 0
  })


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

        <div className="category-buttons">
          {
            categories.map((category) => (
              <button
                key={category}
                onClick={() => setselectedCategory(category)}
                className={selectedCategory === category ? 'category-btn active' : 'category-btn'}
              > {category}
              </button>
            ))
          }
        </div>

        <div className="product-list">
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
              />
            ))
          )}
        </div>

        <div className="sort-container">
          <label htmlFor="sort">Sort by:</label>

          <select id="sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>
      </main>
    </div>
  )
}
export default App