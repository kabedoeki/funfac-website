import './AboutPanel.css'
import FunMark from './FunMark.tsx'
import Panel from './Panel.tsx'
import WarningBanner from './WarningBanner.tsx'

const CREDITS = [
  'LiLaiRa',
  'SmokyJack',
  'Vmod',
  'HappytheMyth',
  'Cessleepless',
  'Vinnybox',
  'FelixVulpes',
  'Scarsji',
  'Doekimakura',
] as const

export default function AboutPanel() {
  return (
    <Panel className="about-panel" corner>
      <div className="about-panel__body">
        <h2 className="about-panel__heading">About F.U.N. Facility</h2>

        <WarningBanner className="about-panel__warning" />

        <div className="about-panel__logo placeholder-art">
          <FunMark variant="logo" />
        </div>

        <div className="about-panel__columns">
          <div>
            <h3 className="about-panel__column-heading">
              What is F.U.N. facility?
            </h3>
            <p className="about-panel__text">
              A derivation from its parent company, F.E.N. (Find. Ecterminate.
              Neutralize,) the FUN facility hosts only the MOST 'fun' of
              Entities! Join the 'misadventures' of the cast in this closed
              off, isolated facility located somewhere in America.
            </p>

            <h3 className="about-panel__column-heading">DISCLAIMER</h3>
            <p className="about-panel__text">
              We are not, in any shape of form, affiliated with any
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
              {CREDITS.map((name) => (
                <li
                  className="badge badge--outline about-panel__credits-item"
                  key={name}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Panel>
  )
}
