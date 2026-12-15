import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Compass, Layers, MapPin } from 'lucide-react'
import { kecamatanData, villagesData } from '../data/mapsData'

const workflowSteps = [
  {
    step: '01',
    title: 'Digitasi & Pengolahan QGIS',
    desc: 'Digitasi batas administrasi kecamatan & desa, poligon bangunan, permukiman, jaringan jalan, sungai, dan sebaran fasilitas publik.',
  },
  {
    step: '02',
    title: 'Ekspor Plugin QGIS2Web',
    desc: 'Mengubah proyek QGIS ke peta web Leaflet interaktif (CRS EPSG:4326) lengkap dengan pop-up informasi dan legenda layer.',
  },
  {
    step: '03',
    title: 'Integrasi Portal Patikraja Map',
    desc: 'Menghubungkan 5 hasil ekspor peta (Kecamatan Patikraja + 4 Desa) ke antarmuka React Vite yang responsif dan mudah diakses.',
  },
]

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Top Split Summary */}
      <div className="grid items-start gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-900 ring-1 ring-emerald-200">
            <Compass className="h-3.5 w-3.5" />
            Tentang Proyek WebGIS
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Tentang Patikraja Map
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            <strong>Patikraja Map</strong> adalah platform Sistem Informasi Geografis berbasis web
            yang dirancang untuk menyajikan pemetaan wilayah{' '}
            <strong>Kecamatan Patikraja, Kabupaten Banyumas, Jawa Tengah</strong> beserta empat desa
            kajian: <strong>Desa Sidabowa</strong>, <strong>Desa Karanganyar</strong>,{' '}
            <strong>Desa Kedungwuluh Lor</strong>, dan <strong>Desa Kedungwuluh Kidul</strong>.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Wilayah Kajian</p>
            <p className="mt-1 text-lg font-extrabold text-slate-900">Kec. Patikraja</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Elevasi Wilayah</p>
            <p className="mt-1 text-lg font-extrabold text-slate-900">{kecamatanData.elevation}</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
            <p className="text-xs font-medium text-emerald-800">Peta QGIS Aktif</p>
            <p className="mt-1 text-lg font-extrabold text-emerald-950">5 Peta Lengkap</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">Cakupan Desa</p>
            <p className="mt-1 text-lg font-extrabold text-slate-900">4 Desa Fokus</p>
          </div>
        </div>
      </div>

      {/* Visual Cardinal Boundary Compass Grid */}
      <div className="mt-12">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Orientasi Geografis
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
            Batas Administrasi Kecamatan Patikraja
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* North */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 md:col-start-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Sebelah Utara
            </span>
            <p className="mt-1 text-base font-bold text-slate-900">
              {kecamatanData.boundaries.utara}
            </p>
          </div>

          {/* West - Center - East row */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 md:col-start-1 md:row-start-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Sebelah Barat
            </span>
            <p className="mt-1 text-base font-bold text-slate-900">
              {kecamatanData.boundaries.barat}
            </p>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-emerald-900 to-emerald-800 p-6 text-center text-white shadow-md md:col-start-2 md:row-start-2">
            <MapPin className="mx-auto h-6 w-6 text-emerald-300" />
            <p className="mt-2 text-lg font-extrabold">{kecamatanData.name}</p>
            <p className="mt-1 text-xs text-emerald-100/85">
              {kecamatanData.regency}, {kecamatanData.province}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 md:col-start-3 md:row-start-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Sebelah Timur
            </span>
            <p className="mt-1 text-base font-bold text-slate-900">
              {kecamatanData.boundaries.timur}
            </p>
          </div>

          {/* South */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 md:col-start-2 md:row-start-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Sebelah Selatan
            </span>
            <p className="mt-1 text-base font-bold text-slate-900">
              {kecamatanData.boundaries.selatan}
            </p>
          </div>
        </div>
      </div>

      {/* 3-Step Horizontal Timeline + Direct Links to All 5 Maps */}
      <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
              <Layers className="h-3.5 w-3.5" />
              Alur Pembuatan Peta
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              Dari QGIS ke Patikraja Map
            </h2>
          </div>
          <Link
            to="/peta-kecamatan"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
          >
            <span>Buka Peta Kecamatan</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {workflowSteps.map((item) => (
            <div key={item.step} className="relative rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-xs font-extrabold text-white">
                {item.step}
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Active 5 Maps Quick Bar */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Peta QGIS yang Sudah Terhubung (5 Peta Aktif)
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Link
              to="/peta-kecamatan"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
            >
              <span>Kecamatan Patikraja</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {villagesData.map((v) => (
              <Link
                key={v.slug}
                to={`/peta-desa/${v.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs font-bold text-emerald-900 transition-colors hover:bg-emerald-100"
              >
                <span>{v.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
