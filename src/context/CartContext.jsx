import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)
const KEY = 'kartly-cart'

// Read the saved cart; ignore missing or damaged data
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved.filter(i => i && i.id && i.qty > 0) : []
  } catch { return [] }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* storage unavailable */ }
  }, [items])

  const addToCart = ({ id, title, price, image }) =>
    setItems(list => list.some(i => i.id === id)
      ? list.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i)
      : [...list, { id, title, price, image, qty: 1 }])
  const changeQty = (id, step) =>
    setItems(list => list.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + step) } : i))
  const removeItem = id => setItems(list => list.filter(i => i.id !== id))
  const clearCart = () => setItems([])

  const count = items.reduce((sum, i) => sum + i.qty, 0)
  // Add in cents to avoid floating point errors
  const total = items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0) / 100

  return (
    <CartContext.Provider value={{ items, count, total, addToCart, changeQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
