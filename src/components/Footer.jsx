import { Link } from 'react-router-dom'
import { MapPin, ArrowUpRight } from 'lucide-react'
import { profileData } from '../data/profileData'
import { villagesData } from '../data/mapsData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-emerald-950/30 bg-[#071E18] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="space-y-4 md:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="block text-base font-extrabold tracking-tight text-white">
                  Patikraja Map
                </span>
                <span className="block text-[11px] text-emerald-200/70">
                  WebGIS • Banyumas, Jawa Tengah
                </span>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300/80">
              Portal pemetaan geografis interaktif untuk Kecamatan Patikraja beserta Desa Sidabowa,
              Desa Karanganyar, Desa Kedungwuluh Lor, dan Desa Kedungwuluh Kidul.
            </p>
          </div>

          {/* Menu */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300/80">
              Menu
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 transition-colors hover:text-white">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/tentang" className="text-slate-300 transition-colors hover:text-white">
                  Tentang
                </Link>
              </li>
              <li>
                <Link to="/peta-desa" className="text-slate-300 transition-colors hover:text-white">
                  Peta Desa
                </Link>
              </li>
              <li>
                <Link
                  to="/peta-kecamatan"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Peta Kecamatan
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-slate-300 transition-colors hover:text-white">
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* 4 Villages Direct Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300/80">
              Peta Wilayah Desa
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {villagesData.map((v) => (
                <li key={v.slug}>
                  <Link
                    to={`/peta-desa/${v.slug}`}
                    className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-emerald-300"
                  >
                    <span>{v.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Creator Card */}
          <div className="md:col-span-3">
            <div className="rounded-2xl border border-emerald-800/60 bg-emerald-950/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                Penyusun Peta &amp; WebGIS
              </p>
              <p className="mt-2 text-sm font-bold text-white">{profileData.nama}</p>
              <p className="mt-0.5 text-xs font-medium text-emerald-100/80">
                NIM {profileData.nim} • Kelas {profileData.kelas}
              </p>
              <p className="mt-1 text-xs text-slate-400">Mata Kuliah {profileData.mataKuliah}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-emerald-900/60 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} Patikraja Map • React, Vite &amp; QGIS2Web</p>
          <p>Kecamatan Patikraja, Kabupaten Banyumas, Jawa Tengah</p>
        </div>
      </div>
    </footer>
  )
}
