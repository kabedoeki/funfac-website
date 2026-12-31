import type { ReactNode } from 'react'
import BackRow from './BackRow.tsx'
import Header from './Header.tsx'
import Panel from './Panel.tsx'
import Watermark from './Watermark.tsx'
import './Notice.css'

interface NoticeProps {
  heading: string
  /** Where the back button leads. Home if left out. */
  backTo?: string
  children: ReactNode
}

/** Whole page with a short message in the middle of an empty panel. */
export default function Notice({ heading, backTo, children }: NoticeProps) {
  return (
    <>
      <Header />
      <BackRow backTo={backTo}>
        <Panel className="notice" corner>
          <Watermark />
          <div className="notice__message">
            <h1 className="notice__heading">{heading}</h1>
            {children}
          </div>
        </Panel>
      </BackRow>
    </>
  )
}
