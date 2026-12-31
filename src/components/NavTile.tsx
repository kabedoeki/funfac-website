import type { ReactNode } from 'react'
import { Link } from 'react-router'
import './NavTile.css'

export type NavTileProps = {
  label: string
  /** Extra line, shown on hover. */
  hint?: string
  art: string
  /** For placing the art within the tile. */
  className: string
} & (
  | { /** Page on this site. */ to: string }
  | { /** Address on another site. */ href: string }
)

/** Picture link. */
export default function NavTile({
  label,
  hint,
  art,
  className,
  ...address
}: NavTileProps) {
  const classes = `nav-tile ${className}`
  const content: ReactNode = (
    <>
      <img className="nav-tile__art" src={art} alt="" loading="lazy" />
      <span className="nav-tile__text">
        <span className="nav-tile__label">{label}</span>
        {hint && <span className="nav-tile__hint">{hint}</span>}
      </span>
    </>
  )

  return 'to' in address ? (
    <Link className={classes} to={address.to}>
      {content}
    </Link>
  ) : (
    <a className={classes} href={address.href} target="_blank" rel="noreferrer">
      {content}
    </a>
  )
}
