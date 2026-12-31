import type { ReactNode } from 'react'
import BackLink from './BackLink.tsx'
import './BackRow.css'

/** Main content of a page with one panel: the back button and the panel. */
export default function BackRow({ children }: { children: ReactNode }) {
  return (
    <main className="back-row">
      <BackLink className="back-row__link" />
      {children}
    </main>
  )
}
