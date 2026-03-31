import FilterBar from './FilterBar.jsx'
import TrackList from './TrackList.jsx'

function Main({ tracks, onTogglePlayback }) {
  return (
    <main className="app-main">
      <FilterBar />
      <TrackList tracks={tracks} onTogglePlayback={onTogglePlayback} />
    </main>
  )
}

export default Main
