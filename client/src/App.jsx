import './App.css'
import ProductCard from './components/ProductCard'

function App() {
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

        <ProductCard/>
      </main>
    </div>
  )
}
export default App