import { useCallback, useMemo, useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import MapViewer from '../components/MapViewer'
import MapPropertySidebar from '../components/MapPropertySidebar'
import { kecamatanData, villagesData } from '../data/mapsData'
import {
  extractQgisMapData,
  focusFeatureOnMap,
  highlightVillageInMap,
  toggleQgisLayer,
} from '../utils/qgisInspector'

export default function PetaKecamatanPage() {
  const navigate = useNavigate()
  const iframeWinRef = useRef(null)

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [hoveredVillage, setHoveredVillage] = useState(null)
  const [mapLayers, setMapLayers] = useState([])
  const [mapFeatures, setMapFeatures] = useState([])
  const [isLoadingFeatures, setIsLoadingFeatures] = useState(true)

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

  const handleIframeReady = useCallback((win) => {
    iframeWinRef.current = win
    setIsLoadingFeatures(true)
    // Wait briefly to ensure custom.js and layers finish initializing
    setTimeout(() => {
      const { layers, features } = extractQgisMapData(win)
      setMapLayers(layers)
      setMapFeatures(features)
      setIsLoadingFeatures(false)
    }, 120)
  }, [])

  const handleToggleLayer = useCallback((layerVar, shouldShow) => {
    const win = iframeWinRef.current
    if (!win) return
    const isNowVisible = toggleQgisLayer(win, layerVar, shouldShow)
    setMapLayers((prev) =>
      prev.map((l) => (l.layerVar === layerVar ? { ...l, visible: isNowVisible } : l)),
    )
  }, [])

  const handleSelectFeature = useCallback((item) => {
    focusFeatureOnMap(iframeWinRef.current, item)
  }, [])

  const handleSidebarHoverVillage = useCallback((name, active) => {
    highlightVillageInMap(iframeWinRef.current, name, active)
  }, [])

  return (
    <div className="flex flex-col lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Left Property & Layer Sidebar */}
      {!sidebarCollapsed && (
        <MapPropertySidebar
          headerSlot={
            <div>
              <div className="mb-2 flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 transition-colors hover:text-emerald-900"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Beranda</span>
                </Link>
                <div className="flex items-center gap-2 text-[11px] font-semibold">
                  <Link
                    to="/peta-desa/sidabowa"
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800 hover:bg-emerald-100"
                  >
                    <MapPin className="h-3 w-3" />
                    Peta Desa
                  </Link>
                  <Link to="/profile" className="text-slate-500 hover:text-slate-900">
                    Profile
                  </Link>
                </div>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Skala Kecamatan
              </span>
              <h1 className="mt-0.5 text-lg font-extrabold tracking-tight text-slate-900">
                {kecamatanData.name}
              </h1>
              <p className="text-xs text-slate-500">
                Arahkan kursor ke poligon desa untuk highlight wilayah.
              </p>
            </div>
          }
          features={mapFeatures}
          layers={mapLayers}
          isLoadingFeatures={isLoadingFeatures}
          hoveredVillage={hoveredVillage}
          onSelectFeature={handleSelectFeature}
          onHoverVillage={handleSidebarHoverVillage}
          onToggleLayer={handleToggleLayer}
          onCollapse={() => setSidebarCollapsed(true)}
          infoSlot={
            <div className="space-y-5">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  Profil Wilayah Kecamatan
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {kecamatanData.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Elevasi</p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900 tabular-nums">
                    {kecamatanData.elevation}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Total Desa</p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900 tabular-nums">
                    {kecamatanData.totalVillagesInDistrict} Desa
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-3.5 text-xs">
                {Object.entries(kecamatanData.boundaries).map(([arah, ket]) => (
                  <div key={arah} className="flex justify-between gap-3 py-2.5">
                    <span className="font-semibold uppercase text-slate-400">{arah}</span>
                    <span className="text-right font-semibold text-slate-800">{ket}</span>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Peta Detail 4 Desa
                </p>
                <div className="mt-2 space-y-1.5">
                  {villagesData.map((v) => (
                    <Link
                      key={v.slug}
                      to={`/peta-desa/${v.slug}`}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800 hover:border-emerald-300 hover:bg-emerald-50"
                    >
                      <span>{v.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          }
        />
      )}

      {/* Full-Viewport Map Area */}
      <div className="h-[76vh] min-h-[480px] flex-1 lg:h-full">
        <MapViewer
          key={kecamatanData.id}
          title={`Peta ${kecamatanData.name}`}
          subtitle={`${kecamatanData.regency}, ${kecamatanData.province}`}
          center={kecamatanData.center}
          zoom={kecamatanData.zoom}
          geojsonUrl={kecamatanData.geojsonUrl}
          qgisWebUrl={kecamatanData.qgisWebUrl}
          hasQgisMap={kecamatanData.hasQgisMap}
          markers={villageMarkers}
          onSelectMarker={(slug) => navigate(`/peta-desa/${slug}`)}
          onIframeReady={handleIframeReady}
          onVillageHover={setHoveredVillage}
          hoveredVillage={hoveredVillage}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
          showHomeShortcut
          fullViewport
        />
      </div>
    </div>
  )
}
