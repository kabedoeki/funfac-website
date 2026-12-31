import BackRow from '../components/BackRow.tsx'
import ChapterList from '../components/ChapterList.tsx'
import CurrentHappenings from '../components/CurrentHappenings.tsx'
import Header from '../components/Header.tsx'
import { newestFirst } from '../data/chapterArchive.ts'
import './ChronologyPage.css'

export default function ChronologyPage() {
  return (
    <>
      <Header title="THE STORY IN CHRONOLOGICAL ORDER" />
      <BackRow>
        <div className="chronology-page">
          <CurrentHappenings />
          <ChapterList chapters={newestFirst} />
        </div>
      </BackRow>
    </>
  )
}
