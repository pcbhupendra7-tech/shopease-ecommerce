import { Link } from 'react-router-dom'

function Cart() {
  return (
    <main>
      <h1>Your Cart</h1>
      <p>Your cart is currently empty.</p>
      <Link to="/products">
        <button>Browse Products</button>
      </Link>
    </main>
  )
}

export default Cart
