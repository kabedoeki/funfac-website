import { Link, useParams } from "react-router";
import BackLink from "../components/BackLink.tsx";
import Header from "../components/Header.tsx";
import Panel from "../components/Panel.tsx";
import { findCharacter, storiesOf, type Character } from "../data/cast.ts";
import { chapterPath } from "../data/chapterArchive.ts";
import NotFoundPage from "./NotFoundPage.tsx";
import "./CharacterBioPage.css";

export default function CharacterBioPage() {
  const { characterId } = useParams<{ characterId: string }>();
  const character = findCharacter(characterId);

  if (!character) return <NotFoundPage />;

  return <CharacterBio character={character} />;
}

function CharacterBio({ character }: { character: Character }) {
  const { name, pageTitle, portrait, reference, bio } = character;

  return (
    <>
      <Header title={pageTitle} />
      <main className="character-bio-page__row">
        <BackLink className="character-bio-page__back" />

        <Panel className="character-bio-page" corner>
          <div className="character-bio-page__grid">
            <div className="character-bio-page__portrait-container">
              <div className="character-bio-page__portrait">
                <img src={portrait} alt={name} />
              </div>
              <a
                className="character-bio-page__ref-link"
                href={reference.url}
                target="_blank"
                rel="noreferrer"
              >
                {reference.label}
              </a>
            </div>

            <div>
              <h2 className="character-bio-page__heading">Bio</h2>
              <div className="character-bio-page__bio-text">
                <p>{bio.intro}</p>
                <p className="character-bio-page__bio-meta">
                  CLASSIFICATION: {bio.classification}
                  <br />
                  DANGER LEVEL: {bio.dangerLevel}
                </p>
                {bio.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            </div>

            <div>
              <div className="character-bio-page__stories-header">
                <h2 className="character-bio-page__heading character-bio-page__heading--tight">
                  Stories
                </h2>
                <p className="character-bio-page__stories-subheading">
                  (Sorted from: Recent to Oldest)
                </p>
              </div>

              <div className="character-bio-page__stories-wrap">
                <div className="character-bio-page__stories-grid">
                  {storiesOf(character).map((story) => (
                    <Link
                      className="character-bio-page__story-card placeholder-art"
                      to={chapterPath(story)}
                      key={story.id}
                    >
                      <span className="character-bio-page__story-tag">
                        {story.status}
                      </span>
                      <div
                        className="character-bio-page__story-scrim"
                        aria-hidden="true"
                      />
                      <div className="character-bio-page__story-meta">
                        <div className="character-bio-page__story-date">
                          {story.date}
                        </div>
                        <div className="character-bio-page__story-title">
                          {story.title}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Panel>
      </main>
    </>
  );
}
