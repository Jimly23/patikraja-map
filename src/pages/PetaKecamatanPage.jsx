import { useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import MapViewer from '../components/MapViewer'
import { kecamatanData, villagesData } from '../data/mapsData'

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

export default function PetaKecamatanPage() {
  const navigate = useNavigate()

  const villageMarkers = useMemo(
    () =>
      villagesData.map((v) => ({
        slug: v.slug,
        label: `${v.name}${v.isPrimary ? ' (Fokus Utama)' : ''}`,
        coords: v.center,
        isPrimary: v.isPrimary,
        radius: v.isPrimary ? 700 : 500,
      })),
    [],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            SKALA KECAMATAN • KABUPATEN BANYUMAS
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Peta {kecamatanData.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            {kecamatanData.regency}, Provinsi {kecamatanData.province}. Menampilkan peta QGIS
            administrasi kecamatan beserta jalan, sungai, bangunan, dan sebaran fasilitas publik.
          </p>
        </div>

        <Link
          to="/peta-desa/sidabowa"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-emerald-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>Fokus Desa Sidabowa</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Map + Inspector */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <MapViewer
            key={kecamatanData.id}
            title={`Peta Wilayah ${kecamatanData.name}`}
            subtitle={`${kecamatanData.regency}, ${kecamatanData.province}`}
            center={kecamatanData.center}
            zoom={kecamatanData.zoom}
            geojsonUrl={kecamatanData.geojsonUrl}
            qgisWebUrl={kecamatanData.qgisWebUrl}
            hasQgisMap={kecamatanData.hasQgisMap}
            markers={villageMarkers}
            onSelectMarker={(slug) => navigate(`/peta-desa/${slug}`)}
            heightClass="h-[500px] sm:h-[610px]"
          />
        </div>

        <div className="space-y-5 lg:col-span-4">
          {/* District Inspector */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                PROFIL WILAYAH KECAMATAN
              </span>
            </div>

            <div className="p-5">
              <p className="text-sm leading-relaxed text-slate-600">
                {kecamatanData.description}
              </p>

              <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 divide-x divide-slate-200">
                <div className="p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    ELEVASI
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 tabular-nums">
                    {kecamatanData.elevation}
                  </p>
                </div>
                <div className="p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    DESA DI PORTAL
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 tabular-nums">
                    {kecamatanData.mappedVillagesCount} dari {kecamatanData.totalVillagesInDistrict}
                  </p>
                </div>
              </div>

              <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100 pt-2 text-xs">
                {Object.entries(kecamatanData.boundaries).map(([arah, ket]) => (
                  <div key={arah} className="flex justify-between gap-3 py-2">
                    <span className="font-semibold uppercase text-slate-400">{arah}</span>
                    <span className="text-right font-semibold text-slate-800">{ket}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Villages Index */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                INDEKS PETA DESA (0{villagesData.length})
              </h3>
            </div>
            <div className="divide-y divide-slate-100 px-5 py-1">
              {villagesData.map((v, idx) => (
                <Link
                  key={v.slug}
                  to={`/peta-desa/${v.slug}`}
                  className="flex items-center justify-between py-3 text-xs transition-colors hover:text-emerald-800"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-400 tabular-nums">0{idx + 1}</span>
                    <div>
                      <p className="font-bold text-slate-900">{v.name}</p>
                      <p className="text-[11px] text-slate-500">{v.areaLabel}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold ${
                        v.hasQgisMap ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {v.hasQgisMap ? 'AKTIF' : 'PROSES'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Layer Legend */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                LAYER PETA KECAMATAN
              </h3>
            </div>
            <div className="divide-y divide-slate-100 px-5 py-2">
              {kecamatanData.plannedLayers.map((layer) => (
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
