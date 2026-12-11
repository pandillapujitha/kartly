import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div><strong className="logo">KARTLY</strong><p>A college milestone project built with React.</p></div>
        <div><Link to="/">Shop</Link><Link to="/cart">Your cart</Link></div>
        <p>Product data from Fake Store API. {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
