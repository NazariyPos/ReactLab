import FilterBar from './FilterBar.jsx'
import TrackList from './TrackList.jsx'

function Main({ tracks }) {
  return (
    <main className="app-main">
      <FilterBar />
      <TrackList tracks={tracks} />
    </main>
  )
}

export default Main
