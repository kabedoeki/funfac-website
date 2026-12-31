import { Link } from 'react-router'
import Header from '../components/Header.tsx'
import './NotFoundPage.css'

const CORNER_DOTS = 9

export default function NotFoundPage() {
  return (
    <>
      <Header title="LOST, VISITOR?" />
      <main className="panel not-found-page">
        <div className="not-found-page__accent-bar" />
        <div className="not-found-page__body">
          <div className="not-found-page__art placeholder-art" aria-hidden="true">
            404
          </div>

          <h2 className="not-found-page__heading">Page not found</h2>
          <p className="not-found-page__text">
            There is nothing contained at this address. It may have been moved,
            or it never existed.
          </p>

          <nav className="not-found-page__links" aria-label="Page not found">
            <Link className="not-found-page__link" to="/">
              ← Back to Home
            </Link>
            <Link className="not-found-page__link" to="/comics">
              Latest Comic ↗
            </Link>
          </nav>

          <div className="not-found-page__corner">
            <div className="dot-grid" aria-hidden="true">
              {Array.from({ length: CORNER_DOTS }, (_, index) => (
                <div className="dot-grid__dot" key={index} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
