import { Link, useParams } from 'react-router-dom'

function TrackDetailsPage({ tracks }) {
  const { id } = useParams()
  const track = tracks.find((item) => String(item.id) === id)

  if (!track) {
    return (
      <main className="page">
        <section className="page-card">
          <h2>Track Not Found</h2>
          <p>The track with ID {id} does not exist.</p>
          <Link to="/tracks" className="inline-link">
            Back to tracks
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="page">
      <section className="page-card">
        <Link to="/tracks" className="inline-link">
          Back to tracks
        </Link>
        <h2>{track.title}</h2>
        <p>Artist: {track.artist}</p>
        <p>Duration: {track.duration}</p>
        <p>Priority: {track.priority}</p>
        <p>Status: {track.isPlaying ? 'Playing' : 'Paused'}</p>
      </section>
    </main>
  )
}

export default TrackDetailsPage
