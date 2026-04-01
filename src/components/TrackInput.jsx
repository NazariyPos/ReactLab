import { useState } from 'react'

function TrackInput({ onAddTrack }) {
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [duration, setDuration] = useState('3:00')
  const [priority, setPriority] = useState('Medium')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim() || !artist.trim()) {
      return
    }

    const newTrack = {
      id: Date.now(),
      title: title.trim(),
      artist: artist.trim(),
      duration: duration.trim() || '3:00',
      priority,
      isPlaying: false,
    }

    onAddTrack(newTrack)

    setTitle('')
    setArtist('')
    setDuration('3:00')
    setPriority('Medium')
  }

  return (
    <form className="track-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Track title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        type="text"
        placeholder="Artist"
        value={artist}
        onChange={(event) => setArtist(event.target.value)}
      />
      <input
        type="text"
        placeholder="Duration (mm:ss)"
        value={duration}
        onChange={(event) => setDuration(event.target.value)}
      />
      <select
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
      >
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <button type="submit" className="primary-btn">Add Track</button>
    </form>
  )
}

export default TrackInput
