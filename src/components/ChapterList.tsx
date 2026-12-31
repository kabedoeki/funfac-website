import { useState } from 'react'
import { Link } from 'react-router'
import type { Chapter } from '../data/chapter.ts'
import { chapterPath, latestChapter } from '../data/chapterArchive.ts'
import Panel from './Panel.tsx'
import './ChapterList.css'

const PER_PAGE = 10

interface ChapterListProps {
  /** Most recent first. */
  chapters: readonly Chapter[]
}

/** Panel with links to Chapters, which visitors can sort and page through. */
export default function ChapterList({ chapters }: ChapterListProps) {
  const [oldestFirst, setOldestFirst] = useState(false)
  const [page, setPage] = useState(1)

  const sorted = oldestFirst ? chapters.toReversed() : chapters
  const pageCount = Math.ceil(chapters.length / PER_PAGE)
  const shown = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <Panel
      className="chapter-list"
      title="Chapters"
      titleAside={
        <label className="chapter-list__sort">
          Sort
          <select
            className="select"
            value={oldestFirst ? 'oldest' : 'recent'}
            onChange={(event) => {
              setOldestFirst(event.target.value === 'oldest')
              setPage(1)
            }}
          >
            <option value="recent">From Most recent</option>
            <option value="oldest">From Oldest</option>
          </select>
        </label>
      }
      corner
    >
      {chapters.length === 0 && (
        <p className="chapter-list__empty">No Chapters yet.</p>
      )}

      <ol className="chapter-list__rows">
        {shown.map((chapter) => {
          const isNewest = chapter === latestChapter
          return (
            <li key={chapter.id}>
              <Link
                className={`chapter-list__row${isNewest ? ' chapter-list__row--newest' : ''}`}
                to={chapterPath(chapter)}
              >
                <span className="chapter-list__number">
                  {chapter.id.padStart(2, '0')}
                </span>
                <span className="chapter-list__title">
                  {chapter.title}
                  {isNewest && (
                    <span className="chapter-list__newest">Newest!</span>
                  )}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>

      {pageCount > 1 && (
        <nav className="chapter-list__pages" aria-label="Pages of Chapters">
          <button
            type="button"
            className="button-link chapter-list__step"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            ← Prev
          </button>
          {pagesToShow(page, pageCount).map((number, index, all) => (
            <span className="chapter-list__page-slot" key={number}>
              {index > 0 && number - all[index - 1] > 1 && (
                <span className="chapter-list__gap">...</span>
              )}
              <button
                type="button"
                className="button-link chapter-list__page"
                aria-label={`Page ${number}`}
                aria-current={number === page ? 'page' : undefined}
                onClick={() => setPage(number)}
              >
                {number}
              </button>
            </span>
          ))}
          <button
            type="button"
            className="button-link chapter-list__step"
            disabled={page === pageCount}
            onClick={() => setPage(page + 1)}
          >
            Next →
          </button>
        </nav>
      )}
    </Panel>
  )
}

/** The first and last page, and those around the current one. */
function pagesToShow(current: number, count: number): number[] {
  return Array.from({ length: count }, (_, index) => index + 1).filter(
    (page) => page === 1 || page === count || Math.abs(page - current) <= 1,
  )
}
