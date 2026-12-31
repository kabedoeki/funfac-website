import { useRef, useState } from 'react'
import { Link } from 'react-router'
import tumblrIcon from '../assets/tumblr-icon.svg'
import FunMark from './FunMark.tsx'
import './Header.css'

type HeaderAction = { label: string } & (
  | { icon: string; href: string }
  | { glyph: string; to: string }
)

/** Only links with a known address: Twitch and merch are still to come. */
const HEADER_ACTIONS: readonly HeaderAction[] = [
  {
    label: 'Ask blog',
    icon: tumblrIcon,
    href: 'https://www.tumblr.com/ask-fun-facility',
  },
  { label: 'FAQ', glyph: '?', to: '/faq' },
]

interface HeaderProps {
  title?: string
  /** Leaves out the buttons. */
  minimal?: boolean
}

export default function Header({ title, minimal = false }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  return (
    <header className="header">
      <div className="header__identity">
        <Link className="header__home" to="/" aria-label="Home">
          <FunMark size={66} />
        </Link>
        {title && <h1 className="header__title">{title}</h1>}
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
            ref={menuRef}
            popover="auto"
            onToggle={(event) => setIsMenuOpen(event.newState === 'open')}
          >
            {HEADER_ACTIONS.map((action) =>
              'to' in action ? (
                <Link
                  className="header__action"
                  to={action.to}
                  // The next page can keep this header, and its open menu.
                  onClick={() => menuRef.current?.hidePopover()}
                  key={action.label}
                >
                  <span className="header__action-glyph" aria-hidden="true">
                    {action.glyph}
                  </span>
                  <span className="header__action-label">{action.label}</span>
                </Link>
              ) : (
                <a
                  className="header__action"
                  href={action.href}
                  target="_blank"
                  rel="noreferrer"
                  key={action.label}
                >
                  <img className="header__action-icon" src={action.icon} alt="" />
                  <span className="header__action-label">{action.label}</span>
                </a>
              ),
            )}
          </div>
        </>
      )}
    </header>
  )
}
