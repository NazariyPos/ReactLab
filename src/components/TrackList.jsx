import TrackItem from './TrackItem.jsx'

function TrackList({ tracks, onTogglePlayback }) {
  return (
    <section className="track-list" aria-label="Track list">
      {tracks.map((track) => (
        <TrackItem
          key={track.id}
          id={track.id}
          title={track.title}
          artist={track.artist}
          duration={track.duration}
          isPlaying={track.isPlaying}
          priority={track.priority}
          onTogglePlayback={onTogglePlayback}
        />
      ))}
    </section>
  )
}

export default TrackList
