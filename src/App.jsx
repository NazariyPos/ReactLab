import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Main from './components/Main.jsx'
import Footer from './components/Footer.jsx'
import './styles/app.css'

const LOCAL_STORAGE_KEY = 'playlist-manager-tracks'

const initialTracks = [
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

function App() {
  const appTitle = 'Playlist Manager'
  const [filterMode, setFilterMode] = useState('all')
  const [tracks, setTracks] = useState(initialTracks)

  useEffect(() => {
    const storedTracks = localStorage.getItem(LOCAL_STORAGE_KEY)

    if (!storedTracks) {
      return
    }

    try {
      const parsedTracks = JSON.parse(storedTracks)

      if (Array.isArray(parsedTracks)) {
        setTracks(parsedTracks)
      }
    } catch {
      setTracks(initialTracks)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tracks))
  }, [tracks])

  const handleTogglePlayback = (trackId) => {
    setTracks((prevTracks) =>
      prevTracks.map((track) =>
        track.id === trackId
          ? { ...track, isPlaying: !track.isPlaying }
          : track,
      ),
    )
  }

  const handleAddTrack = (newTrack) => {
    setTracks((prevTracks) => [...prevTracks, newTrack])
  }

  const handleRemoveTrack = (trackId) => {
    setTracks((prevTracks) => prevTracks.filter((track) => track.id !== trackId))
  }

  const activeTracksCount = tracks.filter((track) => track.isPlaying).length

  return (
    <>
      <div className="app">
        <Header title={appTitle} activeTracksCount={activeTracksCount} />
        <Main
          tracks={tracks}
          filterMode={filterMode}
          onChangeFilter={setFilterMode}
          onAddTrack={handleAddTrack}
          onTogglePlayback={handleTogglePlayback}
          onRemoveTrack={handleRemoveTrack}
        />
        <Footer totalTracks={tracks.length} activeTracksCount={activeTracksCount} />
      </div>
    </>
  )
}

export default App
