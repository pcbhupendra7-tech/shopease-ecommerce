import './App.css'
import ProductCard from './components/ProductCard'

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1499
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      price: 999
    },
    {
      id: 3,
      name: "Wireless Mouse",
      price: 499
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 1999
    }
  ]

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

        <div className="product-list">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
export default App