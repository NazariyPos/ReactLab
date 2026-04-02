import { NavLink } from 'react-router-dom'

function Header({ title, activeTracksCount }) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Music Workspace</p>
        <h1>{title}</h1>
        <p className="subtitle">
          Manage tracks by title, artist, and duration in one clean queue.
        </p>
        <p className="now-playing">Now playing: {activeTracksCount}</p>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Home
        </NavLink>
        <NavLink
          to="/tracks"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Tracks
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          About
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
