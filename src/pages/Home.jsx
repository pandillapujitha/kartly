import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import ProductCard from '../components/ProductCard.jsx'
import Filters from '../components/Filters.jsx'
import { Loader, ErrorMessage } from '../components/Status.jsx'

export default function Home() {
  const { data, loading, error, retry } = useFetch('/products')
  // Filters live in the URL, so they survive going back from a product page
  const [params, setParams] = useSearchParams()
  const search = params.get('q') || ''
  const category = params.get('category') || ''
  const sort = params.get('sort') || ''

  const onChange = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true })
  }

  const products = data || []
  const categories = [...new Set(products.map(p => p.category))]
  const visible = products.filter(p =>
    p.title.toLowerCase().includes(search.trim().toLowerCase()) &&
    (!category || p.category === category))
  if (sort) visible.sort((a, b) => sort === 'asc' ? a.price - b.price : b.price - a.price)

  return (
    <>
      <section className="hero">
        <div>
          <h1>Everyday finds, one easy cart.</h1>
          <p>Clothing, jewellery and electronics with real ratings.</p>
          <a className="btn light" href="#shop">Shop products</a>
        </div>
        <div className="hero-shots">
          {products.filter((_, i) => [0, 4, 8].includes(i)).map(p => <img key={p.id} src={p.image} alt={p.title} />)}
        </div>
      </section>
      <section id="shop">
        <h2>All products</h2>
        <Filters {...{ search, category, sort, categories, onChange }} />
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={retry} />}
        {data && (visible.length ? (
          <>
            <p className="muted">{visible.length} products</p>
            <div className="grid">{visible.map(p => <ProductCard key={p.id} product={p} />)}</div>
          </>
        ) : (
          <div className="state">
            <p>No products match your search.</p>
            <button className="btn" onClick={() => setParams({})}>Clear filters</button>
          </div>
        ))}
      </section>
    </>
  )
}
