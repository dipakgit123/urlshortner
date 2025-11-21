import { useState } from 'react'

export default function AddLinkForm({ onAdd }) {
  const [url, setUrl] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const resp = await fetch(`${import.meta.env.VITE_API_BASE}/api/links`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ url, code })
      })
      const body = await resp.json()
      if (!resp.ok) setError(body.error || 'Failed')
      else {
        setUrl('')
        setCode('')
        onAdd && onAdd()
      }
    } catch {
      setError('Network error')
    }
    setLoading(false)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={url}
        onChange={e=>setUrl(e.target.value)}
        placeholder="Long URL"
        required
        className="input"
      />
      <input
        value={code}
        onChange={e=>setCode(e.target.value)}
        placeholder="Custom code (6-8 chars)"
        className="input"
      />
      <button disabled={loading} type="submit" className="btn">
        {loading ? "Saving..." : "Add"}
      </button>
      {error && <div className="error">{error}</div>}
    </form>
  )
}
