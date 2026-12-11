import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function AddButton({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1200)
    return () => clearTimeout(timer)
  }, [added])
  return (
    <button className={added ? 'btn done' : 'btn'} onClick={() => { addToCart(product); setAdded(true) }}>
      {added ? 'Added to cart' : 'Add to cart'}
    </button>
  )
}
