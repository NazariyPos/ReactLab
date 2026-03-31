function TrackItem({
  id,
  title,
  artist,
  duration,
  isPlaying,
  priority,
  onTogglePlayback,
}) {
  return (
    <article className={isPlaying ? 'track-item playing' : 'track-item'}>
      <div className="track-meta">
        <h3>{title}</h3>
        <p>{artist}</p>
      </div>

      <p className="track-duration">{duration}</p>
      <span className="priority">Priority: {priority}</span>
      <span className={isPlaying ? 'status status-playing' : 'status status-paused'}>
        {isPlaying ? 'Playing' : 'Paused'}
      </span>

      <div className="track-actions">
        <button
          type="button"
          className="play-btn"
          onClick={() => onTogglePlayback(id)}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button type="button" className="ghost-btn">
          Remove
        </button>
      </div>
    </article>
  )
}

export default TrackItem
