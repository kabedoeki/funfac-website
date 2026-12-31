import stripes from '../assets/warning-stripes.svg'
import './WarningBanner.css'

interface WarningBannerProps {
  /** One line that slides sideways to show all of its text. Wraps otherwise. */
  sliding?: boolean
}

export default function WarningBanner({ sliding = false }: WarningBannerProps) {
  return (
    <div
      className={`warning-banner${sliding ? ' warning-banner--sliding' : ''}`}
      role="alert"
    >
      <div className="warning-banner__track">
        <img className="warning-banner__stripes" src={stripes} alt="" />
        <p className="warning-banner__text">
          CONTAINS ADULT CONTENT AROUND SEX, GORE, EXPERIMENTATION, ETC.{' '}
          <u>DO NOT ENGAGE IF YOU'RE A MINOR/UNCOMFORTABLE.</u>
        </p>
        <img className="warning-banner__stripes" src={stripes} alt="" />
      </div>
    </div>
  )
}
