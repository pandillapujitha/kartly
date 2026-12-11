import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import OrderSummary from '../components/OrderSummary.jsx'

// Each rule returns an error message, or an empty string when valid
const rules = {
  name: v => /^[\p{L}\p{M} .'-]{2,}$/u.test(v) ? '' : 'Enter your full name (letters only).',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email, like name@example.com.',
  phone: v => /^\d{10}$/.test(v) ? '' : 'Enter a 10-digit phone number.',
  address: v => v.length >= 10 ? '' : 'Enter your full delivery address (at least 10 characters).'
}
const fields = [
  ['name', 'Full name', 'text', 'name'],
  ['email', 'Email', 'email', 'email'],
  ['phone', 'Phone number', 'tel', 'tel-national'],
  ['address', 'Delivery address', 'textarea', 'street-address']
]

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [errors, setErrors] = useState({})

  if (!items.length) return <Navigate to="/cart" replace />

  const onChange = e => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: rules[name](value.trim()) })
  }

  const placeOrder = e => {
    e.preventDefault()
    const customer = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]))
    const found = Object.fromEntries(Object.keys(rules).map(k => [k, rules[k](customer[k])]))
    setErrors(found)
    const invalid = Object.keys(found).find(k => found[k])
    if (invalid) return e.target.elements[invalid].focus()

    const id = `KRT-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`.toUpperCase()
    navigate('/order-success', { replace: true, state: { id, customer, items, total } })
    clearCart()
  }

  return (
    <>
      <Link to="/cart" className="back">Back to cart</Link>
      <h1>Checkout</h1>
      <div className="cart">
        <form className="form" onSubmit={placeOrder} noValidate>
          {fields.map(([key, label, type, auto]) => {
            const Tag = type === 'textarea' ? 'textarea' : 'input'
            return (
              <label key={key}>{label}
                <Tag name={key} autoComplete={auto} value={form[key]} onChange={onChange}
                  aria-invalid={Boolean(errors[key])}
                  {...(type === 'textarea' ? { rows: 4 } : { type })} />
                {errors[key] && <small className="error" role="alert">{errors[key]}</small>}
              </label>
            )
          })}
          <button className="btn" type="submit">Place Order</button>
        </form>
        <aside>
          <h2>Order summary</h2>
          <OrderSummary items={items} total={total} />
        </aside>
      </div>
    </>
  )
}
