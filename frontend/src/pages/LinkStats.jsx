import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function LinkStats() {
  const { code } = useParams()
  const [link, setLink] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE}/api/links/${code}`)
      .then(r => r.json())
      .then(setLink)
  }, [code])

  if (link?.error) return <div className="error">Error: {link.error}</div>
  if (!link) return <div>Loading...</div>
  return (
    <div className="container">
      <h1 className="page-title">Stats for {link.code}</h1>
      <div className="card">
        <div><b>Target URL:</b> {link.url}</div>
        <div><b>Total Clicks:</b> {link.totalClicks}</div>
        <div><b>Last Clicked:</b> {link.lastClicked ? new Date(link.lastClicked).toLocaleString() : "Never"}</div>
      </div>
    </div>
  )
}
