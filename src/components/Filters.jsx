export default function Filters({ search, category, sort, categories, onChange }) {
  return (
    <div className="filters">
      <input type="search" aria-label="Search products by name" placeholder="Search products by name"
        value={search} onChange={e => onChange('q', e.target.value)} />
      <select aria-label="Category" value={category} onChange={e => onChange('category', e.target.value)}>
        <option value="">All categories</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select aria-label="Sort by price" value={sort} onChange={e => onChange('sort', e.target.value)}>
        <option value="">Featured</option>
        <option value="asc">Price: low to high</option>
        <option value="desc">Price: high to low</option>
      </select>
    </div>
  )
}
