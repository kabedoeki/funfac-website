import { Link } from 'react-router'
import Header from '../components/Header.tsx'
import Panel from '../components/Panel.tsx'
import './NotFoundPage.css'

export default function NotFoundPage() {
  return (
    <>
      <Header title="LOST, VISITOR?" />
      <main>
        <Panel className="not-found-page" corner>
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
          </div>
        </Panel>
      </main>
    </>
  )
}
