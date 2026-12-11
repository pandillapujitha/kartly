import { useEffect, useState } from 'react'

export default function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: true, error: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState({ data: null, loading: true, error: '' })
    fetch(`https://fakestoreapi.com${path}`, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`The store server returned error ${res.status}.`)
        return res.text()
      })
      .then(text => {
        // The API sends an empty body for a product that does not exist
        if (!text) throw new Error('This product was not found.')
        setState({ data: JSON.parse(text), loading: false, error: '' })
      })
      .catch(err => {
        if (err.name !== 'AbortError') setState({ data: null, loading: false, error: err.message })
      })
    return () => controller.abort()
  }, [path, attempt])

  return { ...state, retry: () => setAttempt(a => a + 1) }
}
