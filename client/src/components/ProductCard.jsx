
function ProductCard(props) {
  return (
    <div className="product-card">
      <img
        src={props.product.image}
        alt={props.product.name}
        className="product-image"
      />

      <h3>{props.product.name}</h3>

      <p>Price: ₹{props.product.price}</p>

      <button>Add to Cart</button>
    </div>
  )
}

export default ProductCard

