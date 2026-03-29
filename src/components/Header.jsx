function Header() {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Music Workspace</p>
        <h1>Playlist Manager</h1>
        <p className="subtitle">
          Manage tracks by title, artist, and duration in one clean queue.
        </p>
      </div>
      <button type="button" className="primary-btn">
        + Add Track
      </button>
    </header>
  )
}

export default Header
