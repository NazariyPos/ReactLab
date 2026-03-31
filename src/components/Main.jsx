import FilterBar from './FilterBar.jsx'
import TrackList from './TrackList.jsx'

function Main({ tracks, filterMode, onChangeFilter, onTogglePlayback }) {
  return (
    <main className="app-main">
      <FilterBar filterMode={filterMode} onChangeFilter={onChangeFilter} />
      <TrackList
        tracks={tracks}
        filterMode={filterMode}
        onTogglePlayback={onTogglePlayback}
      />
    </main>
  )
}

export default Main
