import { Link } from "react-router";
import castArt from "../assets/home/cast.webp";
import chronologicalArt from "../assets/home/chronological.webp";
import faqArt from "../assets/home/faq.webp";
import noncanonArt from "../assets/home/noncanon.webp";
import timelineArt from "../assets/home/timeline.webp";
import worldArt from "../assets/home/world.webp";
import { characterPath, drMorphine } from "../data/cast.ts";
import {
  chapterPath,
  firstChapter,
  latestChapter,
} from "../data/chapterArchive.ts";
import NavTile, { type NavTileProps } from "./NavTile.tsx";
import Panel from "./Panel.tsx";
import "./QuickAccessPanel.css";

const TILES: readonly NavTileProps[] = [
  {
    label: "CHRONOLOGICAL",
    hint: "Read everything in order.",
    art: chronologicalArt,
    className: "quick-access-panel__chronological",
    to: "/chronology",
  },
  {
    label: "CAST",
    hint: "All the characters",
    art: castArt,
    className: "quick-access-panel__cast",
    // The only Character for now, until there is a cast page.
    to: characterPath(drMorphine),
  },
  {
    label: "FAQ",
    art: faqArt,
    className: "quick-access-panel__faq",
    to: "/faq",
  },
  {
    label: "WORLD",
    art: worldArt,
    className: "quick-access-panel__world",
    to: "/world",
  },
  {
    label: "TIMELINE",
    art: timelineArt,
    className: "quick-access-panel__timeline",
    to: "/timeline",
  },
  {
    label: "SHITPOST & NONCANON",
    art: noncanonArt,
    className: "quick-access-panel__noncanon",
    href: "https://www.tumblr.com/ask-fun-facility/search/shitpost",
  },
];

export default function QuickAccessPanel() {
  const { cover, date, status, title, description } = latestChapter;

  return (
    <Panel className="quick-access-panel" title="Quick Access" corner>
      <div className="quick-access-panel__body">
        <nav aria-labelledby="quick-access-navigation">
          <h3
            className="quick-access-panel__section-heading"
            id="quick-access-navigation"
          >
            Navigation
          </h3>
          <div className="quick-access-panel__tiles">
            {TILES.map((tile) => (
              <NavTile {...tile} key={tile.label} />
            ))}
          </div>
        </nav>

        <div className="quick-access-panel__section-header">
          <h3 className="quick-access-panel__section-heading">Most Recent</h3>
          <Link
            className="quick-access-panel__text-link"
            to={chapterPath(firstChapter)}
          >
            See From Beginning ↗
          </Link>
        </div>

        <article className="quick-access-panel__post">
          <div className="quick-access-panel__post-preview placeholder-art">
            {cover && <img src={cover} alt="" />}
          </div>
          <div className="quick-access-panel__post-meta">
            <span className="quick-access-panel__post-date">{date}</span>
            <span className="quick-access-panel__post-tag">Comic</span>
            <span
              className={`quick-access-panel__post-tag${status === "Complete" ? " quick-access-panel__post-tag--complete" : ""}`}
            >
              {status}
            </span>
          </div>
          <h4 className="quick-access-panel__post-title">
            <Link to={chapterPath(latestChapter)}>{title}</Link>
          </h4>
          <p className="quick-access-panel__post-description">{description}</p>
          {/* The title's link covers the whole card, this included. */}
          <span className="quick-access-panel__text-link" aria-hidden="true">
            Read More ↗
          </span>
        </article>
      </div>
    </Panel>
  );
}
