import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import EntryDialog from './components/EntryDialog.tsx'
import Footer from './components/Footer.tsx'
import './Layout.css'

export default function Layout() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  // A followed link opens at the top. Back and forward keep their place.
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return (
    <div className="landing">
      <EntryDialog />
      <Outlet />
      <Footer />
    </div>
  )
}
