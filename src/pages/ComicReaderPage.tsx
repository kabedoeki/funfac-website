import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import Header from '../components/Header.tsx'
import {
  chapterPath,
  findChapter,
  latestChapter,
  type Chapter,
  type ChapterInOrder,
} from '../data/chapterArchive.ts'
import './ComicReaderPage.css'

function ComicPagePlaceholder() {
  return (
    <div className="comic-reader__page-placeholder placeholder-art">
      <span>COMIC PAGE PLACEHOLDER</span>
    </div>
  )
}

export default function ComicReaderPage() {
  const { chapterId } = useParams<{ chapterId: string }>()

  const found = findChapter(chapterId)

  if (!found) {
    return <Navigate to={chapterPath(latestChapter)} replace />
  }

  return <ComicReader {...found} />
}

function ComicReader({ chapter, previous, next }: ChapterInOrder) {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [chapter.id])

  function goToChapter(target: Chapter | undefined) {
    if (!target) return
    navigate(chapterPath(target))
  }

  return (
    <>
      <Header minimal />
      <div className="comic-reader">
        <Link to="/" className="comic-reader__back" aria-label="Back">
          ←
        </Link>

        <aside className="comic-reader__info panel">
          <div className="comic-reader__info-body">
            <div className="comic-reader__meta">
              <span className="badge badge--outline">{chapter.date}</span>
              <span className="badge badge--solid">{chapter.status}</span>
            </div>
            <h2 className="comic-reader__title">{chapter.title}</h2>
            <p className="comic-reader__description">{chapter.description}</p>
            <div className="comic-reader__scroll-hint">
              Scroll down
              <br />
              to read.
              <br />↓
            </div>
          </div>
        </aside>

        <div className="comic-reader__feed">
          {chapter.pages.map((page, index) => {
            const isBoundary = index === 0 || index === chapter.pages.length - 1
            return (
              <section
                key={page.id}
                className={`comic-reader__page${isBoundary ? ' comic-reader__page--auto' : ''}`}
              >
                <ComicPagePlaceholder />
              </section>
            )
          })}
        </div>

        <aside className="comic-reader__tags panel">
          <div className="comic-reader__tags-body">
            <h2 className="comic-reader__tags-heading">Tags</h2>
            <div className="comic-reader__tags-list">
              {chapter.tags.map((tag) => (
                <span className="badge badge--outline comic-reader__tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="comic-reader__nav-buttons">
              <button
                type="button"
                className="comic-reader__nav-button"
                disabled={!previous}
                onClick={() => goToChapter(previous)}
              >
                ← Prev Chapter
              </button>
              <button
                type="button"
                className="comic-reader__nav-button"
                disabled={!next}
                onClick={() => goToChapter(next)}
              >
                Next Chapter →
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}
