import { Link, Navigate, useNavigate, useParams } from 'react-router'
import BackLink from '../components/BackLink.tsx'
import Header from '../components/Header.tsx'
import Panel from '../components/Panel.tsx'
import { characterNamed, characterPath } from '../data/cast.ts'
import type { Chapter } from '../data/chapter.ts'
import {
  chapterPath,
  findChapter,
  latestChapter,
  newestFirst,
  type ChapterInOrder,
} from '../data/chapterArchive.ts'
import './ComicReaderPage.css'

export default function ComicReaderPage() {
  const { chapterId } = useParams<{ chapterId: string }>()

  const found = findChapter(chapterId)

  if (!found) {
    return <Navigate to={chapterPath(latestChapter)} replace />
  }

  return <ComicReader {...found} />
}

function ComicReader({ chapter, previous, next }: ChapterInOrder) {
  const { title, date, description, tags, pages } = chapter

  return (
    <>
      <Header minimal />
      <main className="comic-reader">
        <div className="comic-reader__start">
          <BackLink className="comic-reader__back" />

          <Panel className="comic-reader__panel comic-reader__info">
            <div className="comic-reader__heading">
              {date && <p className="comic-reader__date">{date}</p>}
              <h1 className="comic-reader__title">{title}</h1>
            </div>
            {description && (
              <p className="comic-reader__description">{description}</p>
            )}
            <p className="comic-reader__scroll-hint">
              Scroll down
              <br />
              to read.
              <br />↓
            </p>
          </Panel>
        </div>

        <div className="comic-reader__feed">
          {pages.length === 0 && (
            <div className="comic-reader__placeholder placeholder-art">
              COMIC PAGE PLACEHOLDER
            </div>
          )}
          {pages.map(({ src, width, height }, index) => (
            <img
              className="comic-reader__page"
              src={src}
              width={width}
              height={height}
              alt={`Page ${index + 1} of ${pages.length}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              key={src}
            />
          ))}
        </div>

        <Panel className="comic-reader__panel comic-reader__end" title="Tags">
          <ul className="comic-reader__tags">
            {tags.map((tag) => (
              <li key={tag}>
                <Tag name={tag} />
              </li>
            ))}
          </ul>

          <nav className="comic-reader__nav" aria-label="Chapters">
            <ChapterPicker current={chapter} />
            <ArrowLink to={previous} label="Previous Chapter" arrow="←" />
            <ArrowLink to={next} label="Next Chapter" arrow="→" />
          </nav>
        </Panel>
      </main>
    </>
  )
}

/** A Character's name leads to their page. */
function Tag({ name }: { name: string }) {
  const character = characterNamed(name)
  return character ? (
    <Link
      className="button-link comic-reader__tag"
      to={characterPath(character)}
    >
      {name}
    </Link>
  ) : (
    <span className="comic-reader__tag">{name}</span>
  )
}

function ChapterPicker({ current }: { current: Chapter }) {
  const navigate = useNavigate()

  return (
    <select
      className="select comic-reader__picker"
      aria-label="Chapter"
      value={chapterPath(current)}
      onChange={(event) => navigate(event.target.value)}
    >
      {newestFirst.map((chapter) => (
        <option value={chapterPath(chapter)} key={chapter.id}>
          Ch. {chapter.id}
        </option>
      ))}
    </select>
  )
}

interface ArrowLinkProps {
  /** Nothing at either end of the archive. */
  to?: Chapter
  label: string
  arrow: string
}

function ArrowLink({ to, label, arrow }: ArrowLinkProps) {
  return to ? (
    <Link
      className="button-link comic-reader__arrow"
      to={chapterPath(to)}
      aria-label={label}
    >
      {arrow}
    </Link>
  ) : (
    <span className="comic-reader__arrow" aria-hidden="true">
      {arrow}
    </span>
  )
}
