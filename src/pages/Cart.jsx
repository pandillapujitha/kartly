import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import CartItem from '../components/CartItem.jsx'

export default function Cart() {
  const { items, count, total, clearCart } = useCart()
  if (!items.length) return (
    <div className="state">
      <h1>Your cart is empty</h1>
      <p>Add a product and it will show up here.</p>
      <Link className="btn" to="/">Continue Shopping</Link>
    </div>
  )
  return (
    <>
      <h1>Your cart</h1>
      <div className="cart">
        <ul>{items.map(i => <CartItem key={i.id} item={i} />)}</ul>
        <aside>
          <h2>Order summary</h2>
          <p><span>Total items</span><span>{count}</span></p>
          <p className="price"><span>Total</span><span>${total.toFixed(2)}</span></p>
          <Link className="btn" to="/checkout">Proceed to Checkout</Link>
          <Link className="back" to="/">Continue Shopping</Link>
          <button className="remove" onClick={clearCart}>Clear cart</button>
        </aside>
      </div>
    </>
  )
}
