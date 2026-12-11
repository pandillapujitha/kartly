import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import Rating from '../components/Rating.jsx'
import AddButton from '../components/AddButton.jsx'
import { Loader, ErrorMessage } from '../components/Status.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const { data: product, loading, error, retry } = useFetch(`/products/${id}`)

  return (
    <>
      <Link to="/" className="back">Back to products</Link>
      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {product && (
        <div className="details">
          <div className="photo"><img src={product.image} alt={product.title} /></div>
          <div>
            <p className="muted cap">{product.category}</p>
            <h1>{product.title}</h1>
            <Rating {...product.rating} />
            <p className="price">${product.price.toFixed(2)}</p>
            <p>{product.description}</p>
            <AddButton product={product} />
            <Link to="/cart" className="back">View cart</Link>
          </div>
        </div>
      )}
    </>
  )
}
