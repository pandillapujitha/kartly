import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link to="/" className="logo" onClick={close}>KARTLY</Link>
        <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav className={open ? 'links open' : 'links'}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/cart" onClick={close}>
            Cart <span className="badge" key={count}>{count}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
