import type { ReactNode } from 'react'
import watermark from '../assets/gear-watermark.svg'
import BackRow from './BackRow.tsx'
import Header from './Header.tsx'
import Panel from './Panel.tsx'
import './Notice.css'

interface NoticeProps {
  heading: string
  children: ReactNode
}

/** Whole page with a short message in the middle of an empty panel. */
export default function Notice({ heading, children }: NoticeProps) {
  return (
    <>
      <Header />
      <BackRow>
        <Panel className="notice" corner>
          <img className="notice__watermark" src={watermark} alt="" />
          <div className="notice__message">
            <h1 className="notice__heading">{heading}</h1>
            {children}
          </div>
        </Panel>
      </BackRow>
    </>
  )
}
