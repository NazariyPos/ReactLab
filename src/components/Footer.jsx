import { useTheme } from '../context/ThemeContext.jsx'

function Footer({ totalTracks, activeTracksCount }) {
  const { theme } = useTheme()

  return (
    <footer className={`app-footer app-footer--${theme}`}>
      <p>Playlist Manager</p>
      <p>
        Total tracks: {totalTracks} | Active: {activeTracksCount}
      </p>
    </footer>
  )
}

export default Footer
