import { useState } from 'react'
import tumblrIcon from '../assets/tumblr-icon.svg'
import FunMark from './FunMark.tsx'
import './Header.css'

interface HeaderAction {
  label: string
  icon: string
  href: string
}

/** Only links with a known address: Twitch and merch are still to come. */
const HEADER_ACTIONS: readonly HeaderAction[] = [
  {
    label: 'Ask blog',
    icon: tumblrIcon,
    href: 'https://www.tumblr.com/ask-fun-facility',
  },
]

interface HeaderProps {
  title?: string
  minimal?: boolean
}

export default function Header({
  title = 'WELCOME, VISITOR.',
  minimal = false,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="header__identity">
        <FunMark size={66} />
        {!minimal && <h1 className="header__title">{title}</h1>}
      </div>

      {!minimal && (
        <>
          <button
            type="button"
            className="header__menu-toggle"
            popoverTarget="header-actions"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>

          <div
            className="header__actions"
            id="header-actions"
            popover="auto"
            onToggle={(event) => setIsMenuOpen(event.newState === 'open')}
          >
            {HEADER_ACTIONS.map(({ label, icon, href }) => (
              <a
                className="header__action"
                href={href}
                target="_blank"
                rel="noreferrer"
                key={label}
              >
                <img className="header__action-icon" src={icon} alt="" />
                <span className="header__action-label">{label}</span>
              </a>
            ))}
          </div>
        </>
      )}
    </header>
  )
}
