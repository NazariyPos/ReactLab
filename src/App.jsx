import Header from './components/Header.jsx'
import Main from './components/Main.jsx'
import Footer from './components/Footer.jsx'
import './styles/app.css'

function App() {
  const appTitle = 'Playlist Manager'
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

  return (
    <>
      <div className="app">
        <Header title={appTitle} />
        <Main tracks={tracks} />
        <Footer totalTracks={tracks.length} />
      </div>
    </>
  )
}

export default App
