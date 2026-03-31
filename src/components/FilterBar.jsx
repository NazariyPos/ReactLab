const filters = [
  { key: 'all', label: 'All' },
  { key: 'playing', label: 'Playing' },
  { key: 'paused', label: 'Paused' },
]

function FilterBar({ filterMode, onChangeFilter }) {
  return (
    <nav className="filter-bar" aria-label="Playlist filters">
      {filters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          className={
            filterMode === filter.key ? 'filter-btn active' : 'filter-btn'
          }
          onClick={() => onChangeFilter(filter.key)}
        >
          {filter.label}
        </button>
      ))}
    </nav>
  )
}

export default FilterBar
