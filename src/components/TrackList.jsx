import TrackItem from './TrackItem.jsx'

function TrackList({ tracks, filterMode, onTogglePlayback, onRemoveTrack }) {
  const visibleTracks = tracks.filter((track) => {
    if (filterMode === 'playing') return track.isPlaying
    if (filterMode === 'paused') return !track.isPlaying
    return true
  })

  return (
    <>
      {visibleTracks.length > 0 && (
        <p className="list-hint">Showing {visibleTracks.length} tracks</p>
      )}

      {visibleTracks.length === 0 ? (
        <p className="empty-state">No tracks match the selected filter.</p>
      ) : (
        <section className="track-list" aria-label="Track list">
          {visibleTracks.map((track) => (
            <TrackItem
              key={track.id}
              id={track.id}
              title={track.title}
              artist={track.artist}
              duration={track.duration}
              isPlaying={track.isPlaying}
              priority={track.priority}
              onTogglePlayback={onTogglePlayback}
              onRemoveTrack={onRemoveTrack}
            />
          ))}
        </section>
      )}
    </>
  )
}

export default TrackList
