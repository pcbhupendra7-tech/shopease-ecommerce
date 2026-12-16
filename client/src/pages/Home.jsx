import products from '../data/products'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

function Home() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortOrder, setSortOrder] = useState('default')

  const categories = ['All', 'Audio', 'Accessories']

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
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
    <main>
      <h1>Welcome to ShopEase</h1>
      <p>Discover amazing products at great prices.</p>

      <button onClick={() => navigate('/products')}>Explore Products</button>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="category-buttons">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={
              selectedCategory === category
                ? 'category-btn active'
                : 'category-btn'
            }
          >
            {category}
          </button>
        ))}
      </div>

      <div className="sort-container">
        <label htmlFor="sort">Sort by:</label>

        <select
          id="sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      <div className="product-list">
        {sortedProducts.length === 0 ? (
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
    </main>
  )
}

export default Home
