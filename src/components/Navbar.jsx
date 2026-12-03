import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { MapPin, Menu, X, ChevronDown } from 'lucide-react'
import { villagesData } from '../data/mapsData'

const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang', to: '/tentang' },
  { label: 'Peta Desa', to: '/peta-desa', hasDropdown: true },
  { label: 'Peta Kecamatan', to: '/peta-kecamatan' },
  { label: 'Profile', to: '/profile' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desaDropdownOpen, setDesaDropdownOpen] = useState(false)
  const location = useLocation()

  const isPetaDesaActive = location.pathname.startsWith('/peta-desa')

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm shadow-teal-700/20 transition-transform duration-200 group-hover:scale-105">
            <MapPin className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              Patikraja Map
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-slate-500">
              WebGIS • Banyumas, Jateng
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            if (item.hasDropdown) {
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setDesaDropdownOpen(true)}
                  onMouseLeave={() => setDesaDropdownOpen(false)}
                >
                  <NavLink
                    to={item.to}
                    className={() =>
                      `inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                        isPetaDesaActive
                          ? 'bg-teal-50 text-teal-800'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        desaDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </NavLink>

                  {desaDropdownOpen && (
                    <div className="absolute left-0 top-full w-64 pt-1.5">
                      <div className="rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10">
                        <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Wilayah Desa (4 Desa)
                        </div>
                        {villagesData.map((village) => (
                          <Link
                            key={village.slug}
                            to={`/peta-desa/${village.slug}`}
                            onClick={() => setDesaDropdownOpen(false)}
                            className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                              location.pathname === `/peta-desa/${village.slug}` ||
                              (location.pathname === '/peta-desa' && village.isPrimary)
                                ? 'bg-teal-50 font-semibold text-teal-800'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span>{village.name}</span>
                            {village.isPrimary && (
                              <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
                                Utama
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 md:hidden"
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi Mobile">
            {navItems.map((item) => (
              <div key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      (item.hasDropdown ? isPetaDesaActive : isActive)
                        ? 'bg-teal-50 text-teal-800'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
                {item.hasDropdown && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-slate-100 pl-3">
                    {villagesData.map((village) => (
                      <Link
                        key={village.slug}
                        to={`/peta-desa/${village.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-teal-700"
                      >
                        <span>{village.name}</span>
                        {village.isPrimary && (
                          <span className="rounded bg-teal-100 px-1.5 py-0.5 text-[10px] font-semibold text-teal-800">
                            Utama
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
