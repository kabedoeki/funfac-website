import { useParams } from "react-router";
import BackRow from "../components/BackRow.tsx";
import ChapterList from "../components/ChapterList.tsx";
import Header from "../components/Header.tsx";
import Panel from "../components/Panel.tsx";
import { findCharacter, storiesOf } from "../data/cast.ts";
import type { Character, TextRun } from "../data/character.ts";
import ComingSoonPage from "./ComingSoonPage.tsx";
import NotFoundPage from "./NotFoundPage.tsx";
import "./CharacterBioPage.css";

const CAST_PATH = "/characters";

export default function CharacterBioPage() {
  const { characterId } = useParams<{ characterId: string }>();
  const character = findCharacter(characterId);

  if (!character) return <NotFoundPage />;
  if (!character.portrait || character.bio.length === 0) {
    return <ComingSoonPage backTo={CAST_PATH} />;
  }

  return (
    <>
      <Header title={character.title} />
      <BackRow backTo={CAST_PATH}>
        <div className="character-bio-page">
          <Bio character={character} />
          <ChapterList chapters={storiesOf(character)} key={character.id} />
        </div>
      </BackRow>
    </>
  );
}

function Bio({ character }: { character: Character }) {
  const { name, portrait, facts, danger, links, bio } = character;

  return (
    <Panel className="character-bio" title="Bio">
      <div className="character-bio__body">
        <img className="character-bio__portrait" src={portrait} alt={name} />

        <dl className="character-bio__facts">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <Text>{value}</Text>
              </dd>
            </div>
          ))}
          {danger && (
            <div>
              <dt>Danger Level</dt>
              <dd
                className={`character-bio__danger character-bio__danger--${danger.level.toLowerCase()}`}
              >
                <span className="character-bio__danger-level">
                  {danger.level}
                </span>
                {danger.note && <span>{danger.note}</span>}
              </dd>
            </div>
          )}
        </dl>

        <div className="character-bio__text">
          {bio.map((paragraph, index) => (
            <p key={index}>
              {paragraph.map((run, runIndex) => (
                <Run {...run} key={runIndex} />
              ))}
            </p>
          ))}
        </div>

        {links.length > 0 && (
          <ul className="character-bio__links">
            {links.map(({ label, url }) => (
              <li key={label}>
                {url ? (
                  <a
                    className="button-link"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {label}
                  </a>
                ) : (
                  <span className="character-bio__credit">{label}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Panel>
  );
}

function Run({ text, style }: TextRun) {
  const content = <Text>{text}</Text>;
  if (style === "bold") return <strong>{content}</strong>;
  if (style === "italic") return <em>{content}</em>;
  return content;
}

/** Text in which blocks (█) are black, like a word someone crossed out. */
function Text({ children }: { children: string }) {
  return children.split(/(█+)/).map((part, index) =>
    part.startsWith("█") ? (
      <span className="character-bio__redacted" key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
