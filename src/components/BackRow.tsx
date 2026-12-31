import type { ReactNode } from 'react'
import BackLink from './BackLink.tsx'
import './BackRow.css'

interface BackRowProps {
  /** Where the back button leads. Home if left out. */
  backTo?: string
  /** One element, which gets all the width beside the button. */
  children: ReactNode
}

/** Main content of a page: the back button and what is next to it. */
export default function BackRow({ backTo, children }: BackRowProps) {
  return (
    <main className="back-row">
      <BackLink className="back-row__link" to={backTo} />
      {children}
    </main>
  )
}
