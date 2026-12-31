import './AboutPanel.css'
import aboutArt from '../assets/home/about.webp'
import Panel from './Panel.tsx'
import WarningBanner from './WarningBanner.tsx'

const CREDITS = [
  { name: 'LiLaiRa', blog: 'lilaira' },
  { name: 'SmokyJack', blog: 'smokyjack' },
  { name: 'Vmod', blog: 'vmod' },
  { name: 'HappytheMyth', blog: 'happythemyth' },
  { name: 'Cessleepless', blog: 'cessleepless' },
  { name: 'Vinnybox', blog: 'vinnybox' },
  { name: 'FelixVulpes', blog: 'felix-vulpes' },
  { name: 'Scarsji', blog: 'scarsji' },
  { name: 'Doekimakura', blog: 'doekimakura' },
] as const

export default function AboutPanel() {
  return (
    <Panel className="about-panel" title="About F.U.N. Facility" corner>
      <div className="about-panel__body">
        <WarningBanner sliding />

        <div className="about-panel__art">
          <img src={aboutArt} alt="" />
        </div>

        <div className="about-panel__columns">
          <div>
            <h3 className="about-panel__column-heading">
              What is F.U.N. facility?
            </h3>
            <p className="about-panel__text">
              A derivation from its parent company, F.E.N. (Find. Exterminate.
              Neutralize,) the FUN facility hosts only the MOST 'fun' of
              Entities! Join the 'misadventures' of the cast in this closed
              off, isolated facility located somewhere in America.
            </p>

            <h3 className="about-panel__column-heading">DISCLAIMER</h3>
            <p className="about-panel__text">
              We are not, in any shape or form, affiliated with any
              corporation nor anyone outside the list of people mentioned
              below.
            </p>
            <p className="about-panel__text about-panel__text--emphasis">
              Any FunFacility content outside of listed medias are treated as
              NONCANON or NOT APPLICABLE to our current project.
            </p>
          </div>

          <div>
            <h3 className="about-panel__column-heading">Credits</h3>
            <p className="about-panel__credits-intro">
              FunFacility is made real by the following group of friends:
            </p>
            <ul className="about-panel__credits-list">
              {CREDITS.map(({ name, blog }) => (
                <li key={name}>
                  <a
                    className="button-link"
                    href={`https://www.tumblr.com/${blog}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Panel>
  )
}
