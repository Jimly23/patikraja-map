import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, MapPin } from 'lucide-react'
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
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700 text-white shadow-sm shadow-emerald-900/20 transition-transform duration-200 group-hover:scale-105">
            <MapPin className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              Patikraja Map
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              WebGIS Banyumas • Jawa Tengah
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Navigasi Utama">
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
                      `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                        isPetaDesaActive
                          ? 'bg-emerald-900 text-white shadow-sm shadow-emerald-900/15'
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
                    <div className="absolute left-0 top-full w-76 pt-2">
                      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-900/10">
                        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Pilih Wilayah Desa (4 Desa)
                        </div>
                        <div className="space-y-1">
                          {villagesData.map((village, idx) => {
                            const activeItem =
                              location.pathname === `/peta-desa/${village.slug}` ||
                              (location.pathname === '/peta-desa' && village.isPrimary)
                            return (
                              <Link
                                key={village.slug}
                                to={`/peta-desa/${village.slug}`}
                                onClick={() => setDesaDropdownOpen(false)}
                                className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                                  activeItem
                                    ? 'bg-emerald-50 font-bold text-emerald-900'
                                    : 'font-medium text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 truncate">
                                  <span
                                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                                      activeItem
                                        ? 'bg-emerald-800 text-white'
                                        : 'bg-slate-100 text-slate-500'
                                    }`}
                                  >
                                    0{idx + 1}
                                  </span>
                                  <span className="truncate">{village.name}</span>
                                </span>
                                <span
                                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                    village.isPrimary
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-emerald-50 text-emerald-700'
                                  }`}
                                >
                                  {village.isPrimary ? 'Utama' : 'Aktif'}
                                </span>
                              </Link>
                            )
                          })}
                        </div>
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
                  `rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-900 text-white shadow-sm shadow-emerald-900/15'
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
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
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
                    `block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      (item.hasDropdown ? isPetaDesaActive : isActive)
                        ? 'bg-emerald-900 text-white'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
                {item.hasDropdown && (
                  <div className="ml-3 mt-1.5 flex flex-col gap-1 border-l-2 border-emerald-100 pl-3">
                    {villagesData.map((village, idx) => (
                      <Link
                        key={village.slug}
                        to={`/peta-desa/${village.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-900"
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-slate-400">0{idx + 1}</span>
                          <span>{village.name}</span>
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          {village.isPrimary ? 'Utama' : 'Aktif'}
                        </span>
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
