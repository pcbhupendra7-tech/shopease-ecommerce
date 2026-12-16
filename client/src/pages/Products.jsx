import products from '../data/products'
import ProductCard from '../components/ProductCard'

function Products() {
    return (
        <div className="products-page">
            <h1>All Products</h1>


            <div className="product-list">
                {products.map((product) => (
                 <ProductCard
                    key={product.id}
                    product={product} />
                ))}
            </div>
        </div>
    )
}

export default Products