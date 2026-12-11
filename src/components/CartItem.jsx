import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function CartItem({ item }) {
  const { changeQty, removeItem } = useCart()
  return (
    <li className="row">
      <img src={item.image} alt={item.title} />
      <div>
        <Link to={`/product/${item.id}`}>{item.title}</Link>
        <p className="muted">${item.price.toFixed(2)} each</p>
        <div className="qty">
          <button aria-label="Decrease quantity" disabled={item.qty === 1} onClick={() => changeQty(item.id, -1)}>-</button>
          <span>{item.qty}</span>
          <button aria-label="Increase quantity" onClick={() => changeQty(item.id, 1)}>+</button>
          <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      </div>
      <strong>${(item.price * item.qty).toFixed(2)}</strong>
    </li>
  )
}
