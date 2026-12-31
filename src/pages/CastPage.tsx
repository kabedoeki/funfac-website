import BackRow from '../components/BackRow.tsx'
import Header from '../components/Header.tsx'
import NavTile from '../components/NavTile.tsx'
import Panel from '../components/Panel.tsx'
import Watermark from '../components/Watermark.tsx'
import { cast, characterPath } from '../data/cast.ts'
import './CastPage.css'

export default function CastPage() {
  return (
    <>
      <Header title="CAST OF F.U.N. FACILITY" />
      <BackRow>
        <Panel className="cast-page" corner>
          <Watermark />
          <ul className="cast-page__grid">
            {cast.map((character) => (
              <li key={character.id}>
                <NavTile
                  className="cast-page__tile"
                  label={character.name}
                  art={character.thumbnail}
                  to={characterPath(character)}
                />
              </li>
            ))}
          </ul>
        </Panel>
      </BackRow>
    </>
  )
}
