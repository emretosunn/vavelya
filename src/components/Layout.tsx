import { ReactNode } from 'react'
import BottomNavigation from './BottomNavigation'
import PendingReadingBanner from './PendingReadingBanner'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout">
      <PendingReadingBanner />
      <main className="layout-content">
        {children}
      </main>
      <BottomNavigation />
    </div>
  )
}

export default Layout

