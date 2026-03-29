import TrackItem from './TrackItem.jsx'

const tracks = [
  {
    id: 1,
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    duration: '3:20',
    priority: 'High',
    isPlaying: true,
  },
  {
    id: 2,
    title: 'Levitating',
    artist: 'Dua Lipa',
    duration: '3:23',
    priority: 'Medium',
    isPlaying: false,
  },
  {
    id: 3,
    title: 'As It Was',
    artist: 'Harry Styles',
    duration: '2:47',
    priority: 'Low',
    isPlaying: false,
  },
]

function TrackList() {
  return (
    <section className="track-list" aria-label="Track list">
      {tracks.map((track) => (
        <TrackItem
          key={track.id}
          title={track.title}
          artist={track.artist}
          duration={track.duration}
          isPlaying={track.isPlaying}
          priority={track.priority}
        />
      ))}
    </section>
  )
}

export default TrackList
