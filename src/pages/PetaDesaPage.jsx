import { useCallback, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import MapViewer from '../components/MapViewer'
import MapPropertySidebar from '../components/MapPropertySidebar'
import { villagesData } from '../data/mapsData'
import {
  extractQgisMapData,
  focusFeatureOnMap,
  highlightVillageInMap,
  toggleQgisLayer,
} from '../utils/qgisInspector'

export default function PetaDesaPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const iframeWinRef = useRef(null)

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [hoveredArea, setHoveredArea] = useState(null)
  const [mapLayers, setMapLayers] = useState([])
  const [mapFeatures, setMapFeatures] = useState([])
  const [isLoadingFeatures, setIsLoadingFeatures] = useState(true)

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

  const handleIframeReady = useCallback((win) => {
    iframeWinRef.current = win
    setIsLoadingFeatures(true)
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

  const handleSidebarHoverArea = useCallback((name, active) => {
    highlightVillageInMap(iframeWinRef.current, name, active)
  }, [])

  return (
    <div className="flex flex-col lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Left Sidebar with 4-Village Switcher & Live Properties */}
      {!sidebarCollapsed && (
        <MapPropertySidebar
          key={activeVillage.slug}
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
                    to="/peta-kecamatan"
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800 hover:bg-emerald-100"
                  >
                    <span>Kecamatan</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link to="/profile" className="text-slate-500 hover:text-slate-900">
                    Profile
                  </Link>
                </div>
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Peta Wilayah Desa
              </span>

              {/* 4 Village Quick Switcher */}
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {villagesData.map((v, idx) => {
                  const isActive = v.slug === activeVillage.slug
                  return (
                    <button
                      key={v.slug}
                      type="button"
                      onClick={() => navigate(`/peta-desa/${v.slug}`)}
                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-bold transition-colors ${
                        isActive
                          ? 'border-emerald-900 bg-emerald-900 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60'
                      }`}
                    >
                      <span className={isActive ? 'text-emerald-200' : 'text-slate-400'}>
                        0{idx + 1}
                      </span>
                      <span className="truncate">{v.shortName}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          }
          features={mapFeatures}
          layers={mapLayers}
          isLoadingFeatures={isLoadingFeatures}
          hoveredVillage={hoveredArea}
          onSelectFeature={handleSelectFeature}
          onHoverVillage={handleSidebarHoverArea}
          onToggleLayer={handleToggleLayer}
          onCollapse={() => setSidebarCollapsed(true)}
          infoSlot={
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                    {activeVillage.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums">
                    Pos {activeVillage.postalCode}
                  </span>
                </div>
                <h2 className="mt-2.5 text-base font-extrabold text-slate-900">
                  {activeVillage.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {activeVillage.summary}
                </p>
              </div>

              <div className="divide-y divide-slate-200/80 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs tabular-nums">
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Lintang</span>
                  <span className="font-bold text-slate-900">
                    {activeVillage.center[0].toFixed(4)}°
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Bujur</span>
                  <span className="font-bold text-slate-900">
                    {activeVillage.center[1].toFixed(4)}°
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Status</span>
                  <span className="font-bold text-emerald-800">{activeVillage.status}</span>
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Catatan Spasial
                </p>
                {activeVillage.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          }
        />
      )}

      {/* Full-Viewport Map Area */}
      <div className="h-[76vh] min-h-[480px] flex-1 lg:h-full">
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
          onIframeReady={handleIframeReady}
          onVillageHover={setHoveredArea}
          hoveredVillage={hoveredArea}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
          showHomeShortcut
          fullViewport
        />
      </div>
    </div>
  )
}
