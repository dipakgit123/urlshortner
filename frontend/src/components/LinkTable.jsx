
export default function LinkTable({ links, onDelete }) {
  if (!links) return <div>Loading...</div>
  if (links.length === 0) return <div>No links yet!</div>
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Code</th>
          <th>Target URL</th>
          <th>Clicks</th>
          <th>Last Clicked</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {links.map(link => (
          <tr key={link.code}>
            <td>{link.code}</td>
            <td title={link.url}>
              {link.url.length > 30 ? link.url.slice(0, 30) + '…' : link.url}
            </td>
            <td>{link.totalClicks}</td>
            <td>{link.lastClicked ? new Date(link.lastClicked).toLocaleString() : '-'}</td>
            <td>
              <button className="btn-small btn-delete" onClick={() => onDelete(link.code)}>Delete</button>
              <button className="btn-small btn-copy"
  onClick={() => navigator.clipboard.writeText(`${import.meta.env.VITE_SHORT_BASE}/${link.code}`)}>
  Copy
</button>

            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
