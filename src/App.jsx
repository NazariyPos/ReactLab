import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import AboutPage from './pages/AboutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import TrackDetailsPage from './pages/TrackDetailsPage.jsx'
import TracksPage from './pages/TracksPage.jsx'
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
  const [tracks, setTracks] = useState(() => {
    const storedTracks = localStorage.getItem(LOCAL_STORAGE_KEY)

    if (!storedTracks) {
      return initialTracks
    }

    try {
      const parsedTracks = JSON.parse(storedTracks)
      return Array.isArray(parsedTracks) ? parsedTracks : initialTracks
    } catch {
      return initialTracks
    }
  })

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
      <ThemeProvider>
        <div className="app">
          <Header title={appTitle} activeTracksCount={activeTracksCount} />
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  totalTracks={tracks.length}
                  activeTracksCount={activeTracksCount}
                />
              }
            />
            <Route
              path="/tracks"
              element={
                <TracksPage
                  tracks={tracks}
                  filterMode={filterMode}
                  onChangeFilter={setFilterMode}
                  onAddTrack={handleAddTrack}
                  onTogglePlayback={handleTogglePlayback}
                  onRemoveTrack={handleRemoveTrack}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/track/:id"
              element={<TrackDetailsPage tracks={tracks} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer totalTracks={tracks.length} activeTracksCount={activeTracksCount} />
        </div>
      </ThemeProvider>
    </>
  )
}

export default App
