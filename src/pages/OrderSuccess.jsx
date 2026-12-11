import { Link, Navigate, useLocation } from 'react-router-dom'
import OrderSummary from '../components/OrderSummary.jsx'

export default function OrderSuccess() {
  const { state: order } = useLocation()
  if (!order) return <Navigate to="/" replace />
  const { id, customer, items, total } = order
  return (
    <div className="success">
      <h1>Order Successful</h1>
      <p>Thank you, {customer.name}. Your order ID is <strong>{id}</strong>.</p>
      <aside>
        <h2>Order summary</h2>
        <OrderSummary items={items} total={total} />
        <h2>Delivery details</h2>
        <div>{customer.address}<br />{customer.phone}<br />{customer.email}</div>
      </aside>
      <Link className="btn" to="/">Continue Shopping</Link>
    </div>
  )
}
