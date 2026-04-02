import { useEffect, useState } from 'react'

function ApiList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadArtists() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('https://dummyjson.com/users?limit=8')

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        setItems(Array.isArray(data.users) ? data.users : [])
      } catch (requestError) {
        setError(requestError.message || 'Failed to load data')
      } finally {
        setLoading(false)
      }
    }

    loadArtists()
  }, [])

  return (
    <section className="api-section" aria-label="Artist spotlights from API">
      <h2>Artist Spotlights</h2>

      {loading && <p className="api-loading">Loading artist picks...</p>}

      {error && <p className="api-error">Error: {error}</p>}

      {!loading && !error && (
        <div className="api-list">
          {items.map((artist) => (
            <article key={artist.id} className="api-card">
              <p className="api-task">
                {artist.firstName} {artist.lastName}
              </p>
              <p className="api-meta">
                Style: {artist.company?.department || 'Indie'} | {artist.address?.city || 'Unknown city'}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default ApiList
