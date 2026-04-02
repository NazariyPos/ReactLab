import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="page">
      <section className="page-card">
        <h2>404 - Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="inline-link">
          Go to home page
        </Link>
      </section>
    </main>
  )
}

export default NotFoundPage
