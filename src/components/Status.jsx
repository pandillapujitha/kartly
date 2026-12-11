export function Loader() {
  return <div className="state" role="status"><span className="spinner" />Loading products...</div>
}
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state" role="alert">
      <p>Could not load. {message}</p>
      <button className="btn" onClick={onRetry}>Try again</button>
    </div>
  )
}
