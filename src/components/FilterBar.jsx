const filters = ['All Tracks', 'Favorites', 'Recently Added']

function FilterBar() {
  return (
    <nav className="filter-bar" aria-label="Playlist filters">
      {filters.map((filter, index) => (
        <button
          key={filter}
          type="button"
          className={index === 0 ? 'filter-btn active' : 'filter-btn'}
        >
          {filter}
        </button>
      ))}
    </nav>
  )
}

export default FilterBar
