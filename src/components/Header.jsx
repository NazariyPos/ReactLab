import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'

function Header({ title, activeTracksCount }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className={`app-header app-header--${theme}`}>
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
        <button type="button" className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </nav>
    </header>
  )
}

export default Header
