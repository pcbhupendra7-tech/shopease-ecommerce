import products from '../data/products'
import ProductCard from '../components/ProductCard'

function Products() {
  return (
    <main>
      <h1>All Products</h1>
      <p>Browse everything available on ShopEase.</p>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </main>
  )
}

export default Products
