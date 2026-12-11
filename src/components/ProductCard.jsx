import { Link } from 'react-router-dom'
import Rating from './Rating.jsx'
import AddButton from './AddButton.jsx'

export default function ProductCard({ product }) {
  const { id, title, price, image, rating } = product
  return (
    <article className="card">
      <Link to={`/product/${id}`}>
        <div className="photo"><img src={image} alt={title} loading="lazy" /></div>
        <h3>{title}</h3>
      </Link>
      <Rating {...rating} />
      <p className="price">${price.toFixed(2)}</p>
      <AddButton product={product} />
    </article>
  )
}
