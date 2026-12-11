export default function Rating({ rate, count }) {
  return (
    <div className="rating" aria-label={`Rated ${rate} out of 5`}>
      <span className="stars" style={{ '--fill': `${(rate / 5) * 100}%` }} />
      <small>{rate} ({count} reviews)</small>
    </div>
  )
}
