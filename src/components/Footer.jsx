import { Link } from 'react-router-dom'
import { MapPin, Compass } from 'lucide-react'
import { profileData } from '../data/profileData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white">
                <MapPin className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-slate-900">Patikraja Map</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-500">
              Portal WebGIS pemetaan wilayah Kecamatan Patikraja, Kabupaten Banyumas, Jawa Tengah
              serta Desa Sidabowa dan 3 desa sekitarnya.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigasi
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <li>
                <Link to="/" className="text-slate-600 transition-colors hover:text-teal-700">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/tentang" className="text-slate-600 transition-colors hover:text-teal-700">
                  Tentang
                </Link>
              </li>
              <li>
                <Link to="/peta-desa" className="text-slate-600 transition-colors hover:text-teal-700">
                  Peta Desa
                </Link>
              </li>
              <li>
                <Link
                  to="/peta-kecamatan"
                  className="text-slate-600 transition-colors hover:text-teal-700"
                >
                  Peta Kecamatan
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-slate-600 transition-colors hover:text-teal-700">
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Academic Info */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
              <Compass className="h-3.5 w-3.5" />
              Identitas Proyek GIS
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900">{profileData.nama}</p>
            <p className="mt-0.5 font-mono text-xs text-slate-600">
              NIM {profileData.nim} • Kelas {profileData.kelas}
            </p>
            <p className="mt-1 text-xs text-slate-500">Mata Kuliah {profileData.mataKuliah}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {CURRENT_YEAR} Patikraja Map • Dibuat dengan React, Vite &amp; QGIS Ready</p>
          <p>Kecamatan Patikraja, Kabupaten Banyumas, Jawa Tengah</p>
        </div>
      </div>
    </footer>
  )
}
