import TrackItem from './TrackItem.jsx'

function TrackList({ tracks }) {
  return (
    <section className="track-list" aria-label="Track list">
      {tracks.map((track) => (
        <TrackItem
          key={track.id}
          title={track.title}
          artist={track.artist}
          duration={track.duration}
          isPlaying={track.isPlaying}
          priority={track.priority}
        />
      ))}
    </section>
  )
}

export default TrackList
