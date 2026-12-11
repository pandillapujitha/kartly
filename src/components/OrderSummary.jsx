export default function OrderSummary({ items, total }) {
  return (
    <>
      <ul className="summary">
        {items.map(i => (
          <li key={i.id}>
            <span>{i.title} (Qty: {i.qty})</span>
            <span>${(i.price * i.qty).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <div className="summary"><p className="price"><span>Total</span><span>${total.toFixed(2)}</span></p></div>
    </>
  )
}
