import type { ReactNode } from 'react'
import { Link } from 'react-router'
import './NavTile.css'

export interface NavTileProps {
  label: string
  /** Extra line, shown on hover. */
  hint?: string
  art: string
  /** For placing the art within the tile. */
  className: string
  /** Page on this site. */
  to?: string
  /** Address on another site. */
  href?: string
}

/** Picture link. Without an address it is only a picture, not a link. */
export default function NavTile({
  label,
  hint,
  art,
  className,
  to,
  href,
}: NavTileProps) {
  const classes = `nav-tile ${className}`
  const content: ReactNode = (
    <>
      <img className="nav-tile__art" src={art} alt="" />
      <span className="nav-tile__text">
        <span className="nav-tile__label">{label}</span>
        {hint && <span className="nav-tile__hint">{hint}</span>}
      </span>
    </>
  )

  if (to) {
    return (
      <Link className={classes} to={to}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a className={classes} href={href} target="_blank" rel="noreferrer">
        {content}
      </a>
    )
  }
  return <div className={classes}>{content}</div>
}
