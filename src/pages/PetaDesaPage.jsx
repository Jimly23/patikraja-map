import { useMemo } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import {
  MapPin,
  Layers,
  CheckCircle2,
  ArrowRight,
  Compass,
  Navigation,
} from 'lucide-react'
import MapViewer from '../components/MapViewer'
import { villagesData } from '../data/mapsData'

export default function PetaDesaPage() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const activeVillage = useMemo(() => {
    if (!slug) return villagesData[0]
    return villagesData.find((v) => v.slug === slug) || villagesData[0]
  }, [slug])

  const markers = useMemo(
    () => [
      {
        slug: activeVillage.slug,
        label: activeVillage.name,
        coords: activeVillage.center,
        isPrimary: activeVillage.isPrimary,
        radius: 650,
      },
    ],
    [activeVillage],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
            <MapPin className="h-3.5 w-3.5" />
            Wilayah Administrasi Desa • Kecamatan Patikraja
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Peta Desa
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Menampilkan <strong>Desa Sidabowa</strong> sebagai wilayah fokus utama beserta{' '}
            <strong>3 desa lainnya</strong> di Kecamatan Patikraja. Pilih desa di bawah ini untuk
            berpindah tampilan peta.
          </p>
        </div>

        <Link
          to="/peta-kecamatan"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-teal-300 hover:bg-teal-50/50 hover:text-teal-800"
        >
          <Compass className="h-4 w-4 text-teal-700" />
          Lihat Peta Kecamatan Patikraja
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 4 Village Selector Tabs */}
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {villagesData.map((village) => {
          const isActive = village.slug === activeVillage.slug
          return (
            <button
              key={village.slug}
              type="button"
              onClick={() => navigate(`/peta-desa/${village.slug}`)}
              className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                isActive
                  ? 'border-teal-600 bg-teal-700 text-white shadow-md shadow-teal-700/15'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-teal-300 hover:bg-teal-50/40'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : village.isPrimary
                        ? 'bg-teal-100 text-teal-800'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {village.badge}
                </span>
                <Navigation
                  className={`h-3.5 w-3.5 ${isActive ? 'text-teal-100' : 'text-slate-400'}`}
                />
              </div>
              <span className="mt-2 text-sm font-bold">{village.name}</span>
              <span
                className={`mt-0.5 text-[11px] ${
                  isActive ? 'text-teal-100' : 'text-slate-500'
                }`}
              >
                {village.areaLabel}
              </span>
            </button>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Map Viewer */}
        <div className="lg:col-span-8">
          <MapViewer
            title={activeVillage.name}
            subtitle={`Kecamatan Patikraja, Kab. Banyumas • ${activeVillage.areaLabel}`}
            center={activeVillage.center}
            zoom={activeVillage.zoom}
            geojsonUrl={activeVillage.geojsonUrl}
            qgisWebUrl={activeVillage.qgisWebUrl}
            markers={markers}
          />
        </div>

        {/* Village Details Sidebar */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-200">
                {activeVillage.badge}
              </span>
              <span className="font-mono text-xs text-slate-500">
                Kode Pos {activeVillage.postalCode}
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold text-slate-900">{activeVillage.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {activeVillage.summary}
            </p>

            <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 p-3 font-mono text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-400">Lintang (Lat):</span>
                <span className="font-semibold text-slate-800">
                  {activeVillage.center[0].toFixed(4)}°
                </span>
              </div>
              <div className="mt-1 flex justify-between">
                <span className="text-slate-400">Bujur (Lng):</span>
                <span className="font-semibold text-slate-800">
                  {activeVillage.center[1].toFixed(4)}°
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Karakteristik Wilayah
              </p>
              {activeVillage.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Planned QGIS Layers */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-teal-700" />
              <h3 className="text-sm font-bold text-slate-900">Rencana Layer Peta QGIS</h3>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Daftar layer spasial yang sedang disiapkan untuk {activeVillage.name}:
            </p>
            <div className="mt-3.5 space-y-2">
              {activeVillage.plannedLayers.map((layer) => (
                <div
                  key={layer.name}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: layer.color }}
                    />
                    <span className="text-xs font-medium text-slate-800">{layer.name}</span>
                  </div>
                  <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200">
                    {layer.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
