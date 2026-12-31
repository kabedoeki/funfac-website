import picture from '../assets/current-happenings.webp'
import Panel from './Panel.tsx'
import './CurrentHappenings.css'

/** What the story is about right now. Update the text and picture by hand. */
export default function CurrentHappenings() {
  return (
    <Panel className="current-happenings" title="Current Happenings">
      <img
        className="current-happenings__picture"
        src={picture}
        width={849}
        height={703}
        alt="Dr. Morphine grinning at a phone"
      />
      <div className="current-happenings__text">
        <h3 className="current-happenings__heading">Morphine and Morgane</h3>
        <p>They fuckin. Oooo boy they fuckin.</p>
      </div>
    </Panel>
  )
}
