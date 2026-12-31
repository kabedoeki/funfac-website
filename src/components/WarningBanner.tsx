import './WarningBanner.css'

export default function WarningBanner() {
  return (
    <div className="warning-banner" role="alert">
      <div className="warning-banner__icon" aria-hidden="true" />
      <p className="warning-banner__text">
        CONTAINS ADULT CONTENT AROUND SEX, GORE, EXPERIMENTATION, ETC.{' '}
        <u>DO NOT ENGAGE IF YOU'RE A MINOR/UNCOMFORTABLE.</u>
      </p>
    </div>
  )
}
