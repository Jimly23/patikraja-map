import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Compass,
  Layers,
  Map as MapIcon,
  MapPin,
  Navigation,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { kecamatanData, villagesData } from '../data/mapsData'
import { profileData } from '../data/profileData'

const stats = [
  { label: 'Wilayah Kecamatan', value: 'Patikraja', sub: 'Kab. Banyumas, Jateng' },
  { label: 'Peta Desa Tersedia', value: '4 Desa', sub: 'Sidabowa & 3 Desa Lain' },
  { label: 'Format Peta', value: 'QGIS Ready', sub: 'GeoJSON & QGIS2Web' },
  { label: 'Mata Kuliah', value: 'GIS', sub: `Kelas ${profileData.kelas}` },
]

export default function BerandaPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        {/* Subtle Cartographic Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          {/* Hero Copy */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
              <Compass className="h-3.5 w-3.5" />
              <span>Sistem Informasi Geografis • Kabupaten Banyumas</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Jelajahi Peta Digital{' '}
              <span className="text-teal-700">Kecamatan Patikraja</span> &amp;{' '}
              <span className="underline decoration-teal-300 decoration-4 underline-offset-4">
                Desa Sidabowa
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              <strong>Patikraja Map</strong> adalah portal WebGIS minimalis dan interaktif untuk
              menampilkan pemetaan spasial Kecamatan Patikraja, Provinsi Jawa Tengah, beserta
              visualisasi wilayah <strong>Desa Sidabowa</strong> dan 3 desa lainnya yang terintegrasi
              dengan hasil pemetaan QGIS.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/peta-kecamatan"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-teal-700/20 transition-all hover:-translate-y-0.5 hover:bg-teal-800"
              >
                <MapIcon className="h-4 w-4" />
                Buka Peta Kecamatan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/peta-desa/sidabowa"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-300 hover:bg-teal-50/50 hover:text-teal-800"
              >
                <MapPin className="h-4 w-4 text-teal-700" />
                Lihat Peta Desa Sidabowa
              </Link>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                    Cakupan Wilayah
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    Kecamatan Patikraja, Banyumas
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
                  <Sparkles className="h-3 w-3" />
                  QGIS Ready
                </span>
              </div>

              {/* Stylized Cartographic Preview Box */}
              <div className="relative mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-teal-50 via-slate-50 to-sky-50 p-5">
                <svg
                  viewBox="0 0 360 210"
                  className="h-44 w-full"
                  aria-label="Ilustrasi skema peta Kecamatan Patikraja dan 4 desa"
                >
                  {/* Contour lines */}
                  <path
                    d="M12 160 C80 125, 130 175, 200 130 C260 95, 310 120, 352 80"
                    fill="none"
                    stroke="#99F6E4"
                    strokeWidth="2"
                  />
                  <path
                    d="M10 120 C75 90, 145 135, 215 95 C270 65, 315 80, 352 45"
                    fill="none"
                    stroke="#BAE6FD"
                    strokeWidth="2"
                  />
                  {/* River line (Serayu / Logawa) */}
                  <path
                    d="M0 175 Q95 145 180 165 T360 135"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  {/* District polygon outline */}
                  <polygon
                    points="65,45 190,28 295,62 312,148 215,182 88,162 48,104"
                    fill="#0F766E"
                    fillOpacity="0.08"
                    stroke="#0F766E"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  {/* Sidabowa Highlight Pin */}
                  <g transform="translate(175, 68)">
                    <circle r="22" fill="#0F766E" fillOpacity="0.16" />
                    <circle r="8" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2.5" />
                    <rect x="-42" y="-31" width="84" height="19" rx="6" fill="#0F172A" />
                    <text
                      x="0"
                      y="-18"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      Desa Sidabowa
                    </text>
                  </g>
                  {/* 3 Other Village Pins */}
                  <g transform="translate(115, 118)">
                    <circle r="6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="0" y="16" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="600">
                      Notog
                    </text>
                  </g>
                  <g transform="translate(185, 130)">
                    <circle r="6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="0" y="16" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="600">
                      Patikraja
                    </text>
                  </g>
                  <g transform="translate(260, 104)">
                    <circle r="6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="0" y="16" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="600">
                      Kedungrandu
                    </text>
                  </g>
                </svg>

                <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>{kecamatanData.center[0]}° LS, {kecamatanData.center[1]}° BT</span>
                  <span>{kecamatanData.elevation}</span>
                </div>
              </div>

              {/* Quick Village Links */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                {villagesData.map((v) => (
                  <Link
                    key={v.slug}
                    to={`/peta-desa/${v.slug}`}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                      v.isPrimary
                        ? 'border-teal-200 bg-teal-50/80 text-teal-900 hover:bg-teal-100/80'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">{v.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs"
            >
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-teal-700">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Peta Desa Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Menu Peta Desa
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Desa Sidabowa &amp; 3 Desa Wilayah Patikraja
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Pilih salah satu desa di bawah ini untuk melihat pratinjau peta interaktif, daftar
              layer rencana, serta slot integrasi ekspor peta dari QGIS.
            </p>
          </div>
          <Link
            to="/peta-desa"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Buka Semua Peta Desa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {villagesData.map((village) => (
            <Link
              key={village.slug}
              to={`/peta-desa/${village.slug}`}
              className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                village.isPrimary
                  ? 'border-teal-200 bg-gradient-to-b from-teal-50/70 to-white shadow-sm'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      village.isPrimary
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {village.badge}
                  </span>
                  <Navigation className="h-4 w-4 text-slate-400 transition-colors group-hover:text-teal-700" />
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-teal-800">
                  {village.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-teal-700">{village.areaLabel}</p>
                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                  {village.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                <span className="font-mono text-slate-500">
                  {village.center[0].toFixed(3)}, {village.center[1].toFixed(3)}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-teal-700">
                  Buka Peta
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom Feature + Profile Callout */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              Siap Integrasi QGIS
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Mendukung ekspor langsung dari plugin <strong>QGIS2Web</strong> maupun file{' '}
              <strong>GeoJSON</strong> (EPSG:4326) sehingga peta dapat ditambahkan kapan saja
              begitu proses di QGIS selesai.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
              <MapIcon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              Peta Kecamatan &amp; Desa
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Pemisahan tampilan yang rapi antara skala Kecamatan Patikraja dan skala detail 4
              desa lengkap dengan pembacaan koordinat dan ganti basemap.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white">
                <UserCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                Pembuat Website &amp; Peta
              </h3>
              <p className="mt-1 text-sm font-semibold text-teal-800">{profileData.nama}</p>
              <p className="mt-0.5 font-mono text-xs text-slate-600">
                NIM {profileData.nim} • Kelas {profileData.kelas}
              </p>
            </div>
            <Link
              to="/profile"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline"
            >
              Lihat Profil Lengkap
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
