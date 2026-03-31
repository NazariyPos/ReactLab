function Footer({ totalTracks, activeTracksCount }) {
  return (
    <footer className="app-footer">
      <p>Playlist Manager</p>
      <p>
        Total tracks: {totalTracks} | Active: {activeTracksCount}
      </p>
    </footer>
  )
}

export default Footer
