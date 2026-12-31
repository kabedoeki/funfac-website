import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './Layout.tsx'
import LandingPage from './pages/LandingPage.tsx'
import CastPage from './pages/CastPage.tsx'
import CharacterBioPage from './pages/CharacterBioPage.tsx'
import ChronologyPage from './pages/ChronologyPage.tsx'
import ComicReaderPage from './pages/ComicReaderPage.tsx'
import ComingSoonPage from './pages/ComingSoonPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="characters" element={<CastPage />} />
          <Route
            path="characters/:characterId"
            element={<CharacterBioPage />}
          />
          <Route path="comics" element={<ComicReaderPage />} />
          <Route path="comics/:chapterId" element={<ComicReaderPage />} />
          <Route path="chronology" element={<ChronologyPage />} />
          <Route path="faq" element={<ComingSoonPage />} />
          <Route path="world" element={<ComingSoonPage />} />
          <Route path="timeline" element={<ComingSoonPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
