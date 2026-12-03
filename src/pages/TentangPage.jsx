import { Link } from 'react-router-dom'
import {
  Compass,
  FileSpreadsheet,
  Globe2,
  Layers,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import { kecamatanData, villagesData } from '../data/mapsData'

const workflowSteps = [
  {
    step: '01',
    title: 'Pengolahan & Digitasi di QGIS',
    desc: 'Pembuatan peta administrasi, jaringan jalan, sungai, penggunaan lahan, dan titik fasilitas umum wilayah Kecamatan Patikraja serta Desa Sidabowa menggunakan QGIS.',
  },
  {
    step: '02',
    title: 'Ekspor Spasial (QGIS2Web / GeoJSON)',
    desc: 'Hasil peta diekspor ke format GeoJSON (CRS EPSG:4326) atau HTML interaktif melalui plugin QGIS2Web agar kompatibel dengan peramban web.',
  },
  {
    step: '03',
    title: 'Publikasi di Patikraja Map',
    desc: 'File hasil ekspor ditempatkan ke folder public/maps/ pada proyek React Vite ini dan otomatis tampil pada menu Peta Kecamatan serta Peta Desa.',
  },
]

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
          <Globe2 className="h-3.5 w-3.5" />
          Tentang Proyek WebGIS
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Tentang Patikraja Map
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          <strong>Patikraja Map</strong> dikembangkan sebagai platform Sistem Informasi Geografis
          berbasis web (WebGIS) untuk memvisualisasikan informasi spasial wilayah{' '}
          <strong>Kecamatan Patikraja, Kabupaten Banyumas, Jawa Tengah</strong> dengan fokus utama
          pada <strong>Desa Sidabowa</strong> serta dukungan 3 desa lainnya di sekitarnya.
        </p>
      </div>

      {/* Wilayah & Batas Administrasi */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-7">
          <div className="flex items-center gap-2.5 text-teal-700">
            <Compass className="h-5 w-5" />
            <h2 className="text-lg font-bold text-slate-900">
              Gambaran Wilayah Kecamatan Patikraja
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {kecamatanData.description}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {Object.entries(kecamatanData.boundaries).map(([arah, ket]) => (
              <div
                key={arah}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Batas Sebelah {arah}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">{ket}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cakupan Desa */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-5">
          <div className="flex items-center gap-2.5 text-teal-700">
            <MapPin className="h-5 w-5" />
            <h2 className="text-lg font-bold text-slate-900">Cakupan Peta Desa (4 Desa)</h2>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Selain peta skala kecamatan, website ini menyiapkan halaman khusus untuk 4 wilayah desa:
          </p>
          <ul className="mt-4 space-y-2.5">
            {villagesData.map((v) => (
              <li
                key={v.slug}
                className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className={`h-4 w-4 ${v.isPrimary ? 'text-teal-700' : 'text-sky-600'}`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{v.name}</p>
                    <p className="text-xs text-slate-500">{v.areaLabel}</p>
                  </div>
                </div>
                <Link
                  to={`/peta-desa/${v.slug}`}
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Lihat
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Alur Integrasi QGIS */}
      <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
              <Layers className="h-4 w-4" />
              Arsitektur &amp; Alur Kerja
            </div>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Alur Integrasi Peta dari QGIS
            </h2>
          </div>
          <Link
            to="/peta-kecamatan"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Buka Peta Kecamatan
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {workflowSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
            >
              <span className="font-mono text-xs font-bold text-teal-700">
                TAHAP {item.step}
              </span>
              <h3 className="mt-2 text-base font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-teal-200/80 bg-teal-50/60 p-4 text-xs leading-relaxed text-teal-900">
          <FileSpreadsheet className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
          <div>
            <strong>Catatan Pengembangan:</strong> Peta tematik dan digitasi layer saat ini masih
            dalam proses pembuatan di aplikasi <strong>QGIS</strong>. Kerangka website ini sudah
            siap menerima file ekspor GeoJSON maupun folder QGIS2Web tanpa perlu mengubah struktur
            halaman.
          </div>
        </div>
      </div>
    </div>
  )
}
