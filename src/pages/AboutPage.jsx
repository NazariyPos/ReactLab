function AboutPage() {
  return (
    <main className="page">
      <section className="page-card">
        <h2>About Playlist Manager</h2>
        <p>
          Playlist Manager is a React SPA for organizing a music collection.
          The app lets you add tracks through a controlled form, play or pause
          them, remove items, and filter the list by playback status.
        </p>
        <p>
          The current version also keeps the track list in localStorage,
          restores it after page reload, shows artist spotlights from an API,
          and uses React Router for navigation between Home, Tracks, About,
          track details, and the 404 page.
        </p>
      </section>
    </main>
  )
}

export default AboutPage
