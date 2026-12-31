import type { ReactNode } from 'react'
import DotGrid from './DotGrid.tsx'
import './Panel.css'

interface PanelProps {
  className: string
  /** Shown in a bar along the top. */
  title?: string
  /** Control at the right end of the title bar. */
  titleAside?: ReactNode
  /** Dots in the bottom right corner, below the content. */
  corner?: boolean
  children: ReactNode
}

/** Framed box with an accent bar. */
export default function Panel({
  className,
  title,
  titleAside,
  corner = false,
  children,
}: PanelProps) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel__accent-bar" />
      {title && (
        <div className="panel__title-bar">
          <h2 className="panel__title">{title}</h2>
          {titleAside}
        </div>
      )}
      {children}
      {corner && (
        <div className="panel__corner">
          <DotGrid />
        </div>
      )}
    </section>
  )
}
