import Header from '../components/Header.tsx'
import AboutPanel from '../components/AboutPanel.tsx'
import QuickAccessPanel from '../components/QuickAccessPanel.tsx'
import WarningBanner from '../components/WarningBanner.tsx'
import './LandingPage.css'

export default function LandingPage() {
  return (
    <>
      <Header title="WELCOME, VISITOR." />
      <main className="landing__columns">
        <WarningBanner />
        <AboutPanel />
        <QuickAccessPanel />
      </main>
    </>
  )
}
