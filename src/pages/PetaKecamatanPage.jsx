import { useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Compass, Layers, MapPin, ArrowRight, Mountain } from 'lucide-react'
import MapViewer from '../components/MapViewer'
import { kecamatanData, villagesData } from '../data/mapsData'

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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
            <Compass className="h-3.5 w-3.5" />
            Peta Wilayah Skala Kecamatan
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Peta {kecamatanData.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            {kecamatanData.regency}, Provinsi {kecamatanData.province}. Klik titik wilayah desa pada
            peta untuk langsung membuka halaman Peta Desa masing-masing.
          </p>
        </div>

        <Link
          to="/peta-desa/sidabowa"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-teal-800"
        >
          <MapPin className="h-4 w-4" />
          Fokus Desa Sidabowa
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Map + Info Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <MapViewer
            title={`Peta Wilayah ${kecamatanData.name}`}
            subtitle={`${kecamatanData.regency}, ${kecamatanData.province}`}
            center={kecamatanData.center}
            zoom={kecamatanData.zoom}
            geojsonUrl={kecamatanData.geojsonUrl}
            qgisWebUrl={kecamatanData.qgisWebUrl}
            markers={villageMarkers}
            onSelectMarker={(slug) => navigate(`/peta-desa/${slug}`)}
            heightClass="h-[500px] sm:h-[600px]"
          />
        </div>

        <div className="space-y-5 lg:col-span-4">
          {/* District Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h2 className="text-lg font-bold text-slate-900">Profil Wilayah Kecamatan</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {kecamatanData.description}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <Mountain className="h-3.5 w-3.5 text-teal-700" />
                  Ketinggian
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900">{kecamatanData.elevation}</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-teal-700" />
                  Desa di Portal
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {kecamatanData.mappedVillagesCount} dari {kecamatanData.totalVillagesInDistrict}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Batas Administrasi
              </p>
              {Object.entries(kecamatanData.boundaries).map(([arah, ket]) => (
                <div key={arah} className="flex justify-between gap-3 text-xs">
                  <span className="capitalize text-slate-500">{arah}</span>
                  <span className="text-right font-medium text-slate-800">{ket}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Village Jump List */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900">
              Desa Terdaftar pada Peta ({villagesData.length} Desa)
            </h3>
            <div className="mt-3 space-y-2">
              {villagesData.map((v) => (
                <Link
                  key={v.slug}
                  to={`/peta-desa/${v.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-xs transition-colors hover:border-teal-300 hover:bg-teal-50/60"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        v.isPrimary ? 'bg-teal-700' : 'bg-sky-600'
                      }`}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">{v.name}</p>
                      <p className="text-[11px] text-slate-500">{v.areaLabel}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>

          {/* Planned QGIS Layers */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-teal-700" />
              <h3 className="text-sm font-bold text-slate-900">Rencana Layer Kecamatan</h3>
            </div>
            <div className="mt-3 space-y-2">
              {kecamatanData.plannedLayers.map((layer) => (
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
