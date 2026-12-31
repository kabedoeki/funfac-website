import { Link } from "react-router";
import { characterPath, drMorphine } from "../data/cast.ts";
import {
  chapterPath,
  firstChapter,
  latestChapter,
} from "../data/chapterArchive.ts";
import "./QuickAccessPanel.css";

interface NavItem {
  label: string;
  to?: string;
}

const NAV_TOP: readonly NavItem[] = [
  { label: "EVERYTHING DR. MORPHINE", to: characterPath(drMorphine) },
  { label: "CHRONOLOGICAL" },
];

const NAV_BOTTOM: readonly NavItem[] = [
  { label: "FAQ" },
  { label: "CAST" },
  { label: "TIMELINE" },
  { label: "SHITPOST & NONCANON" },
];

const CORNER_DOTS = 9;
const PAGINATION_DOTS = 3;

export default function QuickAccessPanel() {
  return (
    <section className="panel quick-access-panel">
      <div className="quick-access-panel__accent-bar" />
      <div className="quick-access-panel__body">
        <h2 className="quick-access-panel__heading">Quick Access</h2>

        <div className="quick-access-panel__section-header">
          <h3 className="quick-access-panel__section-heading">Most Recent</h3>
          <Link
            className="quick-access-panel__section-link"
            to={chapterPath(firstChapter)}
          >
            See From Beginning ↗
          </Link>
        </div>

        <article className="quick-access-panel__post">
          <div className="quick-access-panel__post-preview placeholder-art">
            <span className="quick-access-panel__post-preview-label">
              COMIC PAGE PLACEHOLDER
            </span>
          </div>
          <div className="quick-access-panel__post-body">
            <div className="quick-access-panel__post-tags">
              <span className="badge badge--outline">{latestChapter.date}</span>
              {latestChapter.tags.map((tag) => (
                <span className="badge badge--solid" key={tag}>
                  {tag}
                </span>
              ))}
              <span className="badge badge--solid">{latestChapter.status}</span>
            </div>
            <h4 className="quick-access-panel__post-title">
              {latestChapter.title}
            </h4>
            <p className="quick-access-panel__post-description">
              {latestChapter.description}
            </p>
            <Link to={chapterPath(latestChapter)}>Read More ↗</Link>

            <div className="quick-access-panel__post-footer">
              <div
                className="quick-access-panel__pagination"
                aria-hidden="true"
              >
                {Array.from({ length: PAGINATION_DOTS }, (_, index) => (
                  <div
                    className={`quick-access-panel__pagination-dot${index === 0 ? " quick-access-panel__pagination-dot--active" : ""}`}
                    key={index}
                  />
                ))}
              </div>
              <div className="dot-grid" aria-hidden="true">
                {Array.from({ length: CORNER_DOTS }, (_, index) => (
                  <div className="dot-grid__dot" key={index} />
                ))}
              </div>
            </div>
          </div>
        </article>

        <nav aria-label="Navigation">
          <div className="quick-access-panel__section-header">
            <h3 className="quick-access-panel__section-heading">Navigation</h3>
            <a className="quick-access-panel__section-link" href="#">
              See All ↗
            </a>
          </div>

          <div className="quick-access-panel__nav-top">
            {NAV_TOP.map(({ label, to }) => {
              const content = (
                <>
                  <div
                    className="quick-access-panel__nav-tile-overlay"
                    aria-hidden="true"
                  />
                  <span className="quick-access-panel__nav-tile-label">
                    {label}
                  </span>
                </>
              );
              return to ? (
                <Link
                  className="quick-access-panel__nav-tile placeholder-art"
                  to={to}
                  key={label}
                >
                  {content}
                </Link>
              ) : (
                <a
                  className="quick-access-panel__nav-tile placeholder-art"
                  href="#"
                  key={label}
                >
                  {content}
                </a>
              );
            })}
          </div>

          <div className="quick-access-panel__nav-bottom">
            {NAV_BOTTOM.map(({ label }) => (
              <a
                className="quick-access-panel__nav-tile placeholder-art"
                href="#"
                key={label}
              >
                <div
                  className="quick-access-panel__nav-tile-overlay"
                  aria-hidden="true"
                />
                <span className="quick-access-panel__nav-tile-label">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
