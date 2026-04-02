import { Link } from 'react-router-dom'

function HomePage({ totalTracks, activeTracksCount }) {
  return (
    <main className="page">
      <section className="page-card">
        <p className="eyebrow">Welcome</p>
        <h2>Playlist Manager</h2>
        <p>
          Organize your tracks, mark what is playing now, and explore artist
          spotlights from API recommendations.
        </p>
        <p>
          Library summary: {totalTracks} tracks, {activeTracksCount} currently
          playing.
        </p>
        <Link to="/tracks" className="inline-link">
          Open tracks dashboard
        </Link>
      </section>
    </main>
  )
}

export default HomePage
