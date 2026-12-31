import { Link } from 'react-router'
import './BackLink.css'

interface BackLinkProps {
  /** For placement only. */
  className: string
  to?: string
}

export default function BackLink({ className, to = '/' }: BackLinkProps) {
  return (
    <Link
      to={to}
      className={`button-link back-link ${className}`}
      aria-label="Back"
    >
      ←
    </Link>
  )
}
