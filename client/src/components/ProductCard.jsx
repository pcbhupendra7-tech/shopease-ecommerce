
function ProductCard(props) {
    return (
        <div className="product-card">

            <img src={props.image} alt={props.name} className="product-image"/>
            <h3>{props.name}</h3>

            <p>Price: ₹{props.price}</p>

            <button>Add to Cart</button>
        </div>
    )
}

export default ProductCard
