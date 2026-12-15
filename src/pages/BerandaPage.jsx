import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  UserCheck,
} from 'lucide-react'
import { kecamatanData, villagesData } from '../data/mapsData'
import { profileData } from '../data/profileData'

export default function BerandaPage() {
  const primaryVillage = villagesData[0]
  const otherVillages = villagesData.slice(1)

  return (
    <div>
      {/* Hero + Bento Showcase */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
          {/* Top Editorial Intro */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-bold text-emerald-900">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span>5 Peta QGIS2Web Aktif • Kecamatan Patikraja, Banyumas</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Pemetaan Digital Wilayah{' '}
              <span className="text-emerald-800">Kecamatan Patikraja</span> &amp;{' '}
              <span className="decoration-emerald-400/70 underline decoration-4 underline-offset-4">
                Desa Sidabowa
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Portal WebGIS interaktif untuk menelusuri peta administrasi, jaringan jalan, sungai,
              bangunan, serta fasilitas publik di Kecamatan Patikraja dan empat desa kajian hasil
              pemetaan QGIS.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/peta-kecamatan"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-emerald-900/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-800"
              >
                <Compass className="h-4 w-4" />
                <span>Jelajahi Peta Kecamatan</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/peta-desa/sidabowa"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition-all hover:border-emerald-400 hover:bg-emerald-50/40 hover:text-emerald-900"
              >
                <MapPin className="h-4 w-4 text-emerald-700" />
                <span>Buka Desa Sidabowa</span>
              </Link>
            </div>
          </div>

          {/* Bento Grid: 1 District Featured Card + 2x2 Villages Quick Grid */}
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            {/* Featured Kecamatan Card */}
            <Link
              to="/peta-kecamatan"
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#0B251E] p-7 text-white shadow-lg shadow-emerald-950/15 transition-transform duration-300 hover:-translate-y-1 lg:col-span-7"
            >
              {/* Subtle Topographic SVG Lines */}
              <svg
                viewBox="0 0 500 280"
                className="pointer-events-none absolute -right-10 -top-6 h-full w-full opacity-15"
                fill="none"
              >
                <path
                  d="M20 220 C120 140, 220 240, 340 130 C410 70, 460 95, 500 50"
                  stroke="#A7F3D0"
                  strokeWidth="2"
                />
                <path
                  d="M0 175 C110 95, 210 190, 330 90 C400 35, 455 55, 500 15"
                  stroke="#6EE7B7"
                  strokeWidth="1.5"
                />
                <circle cx="380" cy="175" r="78" stroke="#A7F3D0" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx="380" cy="175" r="46" stroke="#A7F3D0" strokeWidth="1.2" />
              </svg>

              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-100 backdrop-blur-xs">
                  <Layers className="h-3.5 w-3.5" />
                  Skala Kecamatan • Peta Utama
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  QGIS2Web Aktif
                </span>
              </div>

              <div className="relative mt-10">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {kecamatanData.name}
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-emerald-100/85">
                  {kecamatanData.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <div className="flex flex-wrap gap-5 text-xs text-emerald-100/80 tabular-nums">
                    <span>13 Desa Administrasi</span>
                    <span>Elevasi {kecamatanData.elevation}</span>
                    <span>
                      {kecamatanData.center[0]}°, {kecamatanData.center[1]}°
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                    Buka Peta
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>

            {/* 2x2 Village Quick-Launch Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {villagesData.map((v, idx) => (
                <Link
                  key={v.slug}
                  to={`/peta-desa/${v.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-900">
                        0{idx + 1}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        Aktif
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-base font-bold text-slate-900 group-hover:text-emerald-900">
                      {v.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">{v.areaLabel}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <span className="font-medium text-slate-400 tabular-nums">
                      {v.center[0].toFixed(3)}, {v.center[1].toFixed(3)}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-colors group-hover:text-emerald-800" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Village Spotlight + 3 Villages */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Menu Peta Desa
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Fokus Desa Sidabowa &amp; 3 Desa Lainnya
            </h2>
          </div>
          <Link
            to="/peta-desa"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-emerald-900"
          >
            <span>Lihat Semua di Peta Desa</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Primary Spotlight: Desa Sidabowa */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E4DEC9] bg-[#F5F2EA] p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-900 px-3 py-1 text-xs font-bold text-white">
                  Desa Fokus Utama
                </span>
                <span className="text-xs font-semibold text-slate-600 tabular-nums">
                  Kode Pos {primaryVillage.postalCode}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900">
                {primaryVillage.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-emerald-800">
                {primaryVillage.areaLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {primaryVillage.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#E4DEC9] pt-4">
                {primaryVillage.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-slate-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={`/peta-desa/${primaryVillage.slug}`}
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
            >
              <span>Buka Peta Desa Sidabowa</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 3 Other Villages Stack */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {otherVillages.map((village) => (
              <Link
                key={village.slug}
                to={`/peta-desa/${village.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all hover:border-emerald-300 hover:shadow-md sm:flex-row sm:items-center"
              >
                <div className="max-w-lg space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Peta QGIS Aktif
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {village.areaLabel}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-900">
                    {village.name}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {village.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                  <span className="text-xs font-semibold text-slate-400 tabular-nums">
                    {village.center[0].toFixed(3)}, {village.center[1].toFixed(3)}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-emerald-900 group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Split Cards: Tentang & Profile */}
      <section className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Tentang Sistem
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                Dari QGIS ke WebGIS Interaktif
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Pelajari cakupan batas administrasi Kecamatan Patikraja, detail layer spasial yang
                digunakan, serta alur ekspor peta QGIS2Web hingga tampil di portal ini.
              </p>
            </div>
            <Link
              to="/tentang"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:underline"
            >
              <span>Baca Selengkapnya</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-slate-900 p-7 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <UserCheck className="h-3.5 w-3.5" />
                  Pembuat Website &amp; Peta
                </span>
                <h3 className="mt-2 text-xl font-extrabold">{profileData.nama}</h3>
                <p className="mt-1 text-xs font-semibold text-emerald-200">
                  NIM {profileData.nim} • Kelas {profileData.kelas} • Mata Kuliah GIS
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {profileData.bio}
                </p>
              </div>
            </div>
            <Link
              to="/profile"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-300 hover:text-emerald-200"
            >
              <span>Lihat Halaman Profile</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
