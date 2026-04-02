import FilterBar from './FilterBar.jsx'
import TrackInput from './TrackInput.jsx'
import TrackList from './TrackList.jsx'
import ApiList from './ApiList.jsx'

function Main({
  tracks,
  filterMode,
  onChangeFilter,
  onAddTrack,
  onTogglePlayback,
  onRemoveTrack,
}) {
  return (
    <main className="app-main">
      <TrackInput onAddTrack={onAddTrack} />
      <FilterBar filterMode={filterMode} onChangeFilter={onChangeFilter} />
      <TrackList
        tracks={tracks}
        filterMode={filterMode}
        onTogglePlayback={onTogglePlayback}
        onRemoveTrack={onRemoveTrack}
      />
      <ApiList />
    </main>
  )
}

export default Main
