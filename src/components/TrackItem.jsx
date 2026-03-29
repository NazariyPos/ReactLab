function TrackItem({ title, artist, duration, isPlaying, priority }) {
  return (
    <article className="track-item">
      <div className="track-meta">
        <h3>{title}</h3>
        <p>{artist}</p>
      </div>

      <p className="track-duration">{duration}</p>
      <span className="priority">Priority: {priority}</span>

      <div className="track-actions">
        <button type="button" className="play-btn">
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
