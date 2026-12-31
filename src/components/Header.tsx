import { useState } from 'react'
import './Header.css'

const HEADER_ACTIONS = [
  { glyph: 't', label: 'Text Size' },
  { glyph: '?', label: 'FAQ' },
  { glyph: '▶', label: 'Latest Episode' },
  { glyph: '☺', label: 'Mood Toggle' },
] as const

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
        <div className="header__mark">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
            <circle
              cx="17"
              cy="17"
              r="13"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
            <text
              x="17"
              y="21"
              textAnchor="middle"
              fontFamily="JetBrains Mono"
              fontWeight="800"
              fontSize="10"
              fill="var(--accent)"
            >
              FUN
            </text>
          </svg>
        </div>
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
            {HEADER_ACTIONS.map(({ glyph, label }) => (
              <button type="button" className="header__action" key={label}>
                <span className="header__action-glyph" aria-hidden="true">
                  {glyph}
                </span>
                <span className="header__action-label">{label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </header>
  )
}
