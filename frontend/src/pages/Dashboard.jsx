import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import AddLinkForm from '../components/AddLinkForm'
import LinkTable from '../components/LinkTable'

export default function Dashboard() {
  const [links, setLinks] = useState([])
  const fetchLinks = () =>
    fetch(`${import.meta.env.VITE_API_BASE}/api/links`)
      .then(r => r.json())
      .then(setLinks)

  useEffect(fetchLinks, [])
  const handleDelete = async code => {
    await fetch(`${import.meta.env.VITE_API_BASE}/api/links/${code}`, { method: 'DELETE' })
    fetchLinks()
  }

  return (
    <div className="container">
      <Header />
      <main>
        <AddLinkForm onAdd={fetchLinks}/>
        <LinkTable links={links} onDelete={handleDelete}/>
      </main>
    </div>
  )
}
