import { useMemo } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import MapViewer from '../components/MapViewer'
import { villagesData } from '../data/mapsData'

function LayerGeometryIcon({ type, color }) {
  if (type === 'Polygon') {
    return (
      <span
        className="inline-block h-3 w-3 shrink-0 rounded-[2px] border"
        style={{ backgroundColor: `${color}28`, borderColor: color }}
      />
    )
  }
  if (type === 'Polyline') {
    return (
      <span
        className="inline-block h-[3px] w-3.5 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
    )
  }
  return (
    <span
      className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
      style={{ backgroundColor: color }}
    />
  )
}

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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            PETA DESA • KECAMATAN PATIKRAJA
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Peta Wilayah Desa
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Pilih salah satu dari 4 desa di bawah ini untuk menampilkan peta QGIS beserta atribut
            dan daftar layer spasialnya.
          </p>
        </div>

        <Link
          to="/peta-kecamatan"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-emerald-400 hover:text-emerald-900"
        >
          <span>Lihat Peta Kecamatan</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 4 Village Segmented Switcher */}
      <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-white divide-x divide-y divide-slate-200 sm:grid-cols-4 sm:divide-y-0">
        {villagesData.map((village, idx) => {
          const isActive = village.slug === activeVillage.slug
          return (
            <button
              key={village.slug}
              type="button"
              onClick={() => navigate(`/peta-desa/${village.slug}`)}
              className={`flex flex-col items-start p-3.5 text-left transition-colors ${
                isActive
                  ? 'bg-emerald-900 text-white'
                  : 'bg-white text-slate-900 hover:bg-slate-50'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-bold tabular-nums ${
                    isActive ? 'text-emerald-200' : 'text-slate-400'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-bold ${
                    isActive
                      ? 'text-emerald-100'
                      : village.hasQgisMap
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive
                        ? 'bg-emerald-300'
                        : village.hasQgisMap
                          ? 'bg-emerald-600'
                          : 'bg-amber-500'
                    }`}
                  />
                  {village.hasQgisMap ? 'AKTIF' : 'PROSES'}
                </span>
              </div>
              <span className="mt-2 text-sm font-bold tracking-tight">{village.name}</span>
              <span
                className={`mt-0.5 text-[11px] ${
                  isActive ? 'text-emerald-100/80' : 'text-slate-500'
                }`}
              >
                {village.areaLabel}
              </span>
            </button>
          )
        })}
      </div>

      {/* Main Workspace Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <MapViewer
            key={activeVillage.slug}
            title={activeVillage.name}
            subtitle={`Kecamatan Patikraja, Kab. Banyumas • ${activeVillage.areaLabel}`}
            center={activeVillage.center}
            zoom={activeVillage.zoom}
            geojsonUrl={activeVillage.geojsonUrl}
            qgisWebUrl={activeVillage.qgisWebUrl}
            hasQgisMap={activeVillage.hasQgisMap}
            markers={markers}
          />
        </div>

        {/* GIS Attribute Inspector Sidebar */}
        <div className="space-y-5 lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/70 px-5 py-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                ATRIBUT WILAYAH
              </span>
              <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                POS {activeVillage.postalCode}
              </span>
            </div>

            <div className="p-5">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                {activeVillage.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activeVillage.summary}
              </p>

              {/* Coordinate Table */}
              <div className="mt-4 divide-y divide-slate-200/80 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs tabular-nums">
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-500">LINTANG (LAT)</span>
                  <span className="font-bold text-slate-900">
                    {activeVillage.center[0].toFixed(4)}°
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-500">BUJUR (LNG)</span>
                  <span className="font-bold text-slate-900">
                    {activeVillage.center[1].toFixed(4)}°
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium text-slate-500">STATUS PETA</span>
                  <span
                    className={`font-bold ${
                      activeVillage.hasQgisMap ? 'text-emerald-800' : 'text-amber-700'
                    }`}
                  >
                    {activeVillage.status}
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  CATATAN SPASIAL
                </p>
                {activeVillage.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Layer Legend Inspector */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {activeVillage.hasQgisMap ? 'LAYER PETA QGIS' : 'RENCANA LAYER QGIS'}
              </h3>
            </div>
            <div className="divide-y divide-slate-100 px-5 py-2">
              {activeVillage.plannedLayers.map((layer) => (
                <div
                  key={layer.name}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <LayerGeometryIcon type={layer.type} color={layer.color} />
                    <span className="text-xs font-semibold text-slate-800">{layer.name}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">{layer.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
