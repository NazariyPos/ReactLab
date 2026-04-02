import Main from '../components/Main.jsx'

function TracksPage({
  tracks,
  filterMode,
  onChangeFilter,
  onAddTrack,
  onTogglePlayback,
  onRemoveTrack,
}) {
  return (
    <Main
      tracks={tracks}
      filterMode={filterMode}
      onChangeFilter={onChangeFilter}
      onAddTrack={onAddTrack}
      onTogglePlayback={onTogglePlayback}
      onRemoveTrack={onRemoveTrack}
    />
  )
}

export default TracksPage
