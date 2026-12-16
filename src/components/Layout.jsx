import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const isMapWorkspace =
    pathname.startsWith('/peta-kecamatan') || pathname.startsWith('/peta-desa')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
      {!isMapWorkspace && <Navbar />}
      <main className="flex-1">{children}</main>
      {!isMapWorkspace && <Footer />}
    </div>
  )
}
