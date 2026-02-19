import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './Header'

export default function Layout() {
  const { pathname } = useLocation()
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  
  return (
    <div className="min-h-screen bg-miro-black">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
