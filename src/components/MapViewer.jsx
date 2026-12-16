import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import L from 'leaflet'
import {
  Maximize2,
  Minimize2,
  RotateCcw,
  Layers,
  Info,
  X,
  FileCode2,
  ExternalLink,
  CheckCircle2,
  Clock,
  PanelLeftOpen,
  ArrowLeft,
  Loader2,
  MapPin,
} from 'lucide-react'

const BASEMAPS = {
  osm: {
    label: 'OSM Standar',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    className: '',
  },
  minimal: {
    label: 'Minimalis',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    className: 'grayscale-[60%] brightness-[1.03] contrast-[0.95]',
  },
  satellite: {
    label: 'Satelit',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    className: '',
  },
}

export default function MapViewer({
  title,
  subtitle,
  center,
  zoom = 14,
  geojsonUrl,
  qgisWebUrl,
  hasQgisMap = false,
  markers = [],
  onSelectMarker,
  onIframeReady,
  onVillageHover,
  hoveredVillage = null,
  sidebarCollapsed = false,
  onToggleSidebar,
  showHomeShortcut = false,
  fullViewport = false,
  heightClass = 'h-[480px] sm:h-[580px]',
}) {
  const mapContainerRef = useRef(null)
  const iframeRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const tileLayerRef = useRef(null)
  const geojsonLayerRef = useRef(null)
  const markersLayerRef = useRef(null)
  const viewRef = useRef({ center, zoom })

  const [basemap, setBasemap] = useState('osm')
  const [coords, setCoords] = useState({ lat: center[0], lng: center[1], zoom })
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [qgisMode, setQgisMode] = useState(hasQgisMap && qgisWebUrl ? 'qgisweb' : 'loading')
  const [isIframeLoaded, setIsIframeLoaded] = useState(false)
  const [geojsonData, setGeojsonData] = useState(null)

  const syncIframeLayout = useCallback(() => {
    const iframe = iframeRef.current
    if (!iframe) return
    try {
      const doc = iframe.contentDocument
      const win = iframe.contentWindow
      // Guard against stale browser-cached SPA fallback HTML inside the iframe
      if (doc && doc.getElementById('root') && !doc.getElementById('map') && qgisWebUrl) {
        const sep = qgisWebUrl.includes('?') ? '&' : '?'
        win?.location.replace(`${qgisWebUrl}${sep}t=${Date.now()}`)
        return
      }
      if (doc && doc.head) {
        let styleEl = doc.getElementById('patikraja-responsive-override')
        if (!styleEl) {
          styleEl = doc.createElement('style')
          styleEl.id = 'patikraja-responsive-override'
          styleEl.textContent = `
            html, body, #map {
              width: 100% !important;
              height: 100% !important;
              margin: 0 !important;
              padding: 0 !important;
              overflow: hidden !important;
            }
          `
          doc.head.appendChild(styleEl)
        }
      }
      if (win) {
        win.__onVillageHover = (name) => {
          onVillageHover?.(name)
        }
        win.dispatchEvent(new Event('resize'))
        if (win.map && typeof win.map.invalidateSize === 'function') {
          win.map.invalidateSize()
        }
        onIframeReady?.(win)
      }
      setIsIframeLoaded(true)
    } catch {
      setIsIframeLoaded(true)
    }
  }, [qgisWebUrl, onIframeReady, onVillageHover])

  // Check if QGIS2Web export or GeoJSON file exists in maps/ or public/maps/
  useEffect(() => {
    let cancelled = false

    async function detectQgisSources() {
      setIsIframeLoaded(false)
      if (hasQgisMap && qgisWebUrl) {
        setGeojsonData(null)
        setQgisMode('qgisweb')
        return
      }

      setQgisMode('loading')
      setGeojsonData(null)

      if (qgisWebUrl) {
        try {
          const res = await fetch(qgisWebUrl, { method: 'GET', cache: 'no-store' })
          if (res.ok) {
            const text = await res.text()
            const isSpaFallback = text.includes('<div id="root"></div>')
            if (
              !isSpaFallback &&
              (text.includes('qgis2web') || text.includes('L.map') || text.includes('ol.Map'))
            ) {
              if (!cancelled) setQgisMode('qgisweb')
              return
            }
          }
        } catch {
          // Ignore network/file absence and fall through
        }
      }

      if (geojsonUrl) {
        try {
          const res = await fetch(geojsonUrl, { method: 'GET', cache: 'no-store' })
          const contentType = res.headers.get('content-type') || ''
          if (res.ok && !contentType.includes('text/html')) {
            const data = await res.json()
            if (data && (data.type === 'FeatureCollection' || data.type === 'Feature')) {
              if (!cancelled) {
                setGeojsonData(data)
                setQgisMode('geojson')
              }
              return
            }
          }
        } catch {
          // Ignore missing GeoJSON
        }
      }

      if (!cancelled) setQgisMode('preview')
    }

    detectQgisSources()
    return () => {
      cancelled = true
    }
  }, [geojsonUrl, qgisWebUrl, hasQgisMap])

  // Initialize Leaflet map when not in qgisweb iframe mode
  useEffect(() => {
    if (qgisMode === 'qgisweb' || qgisMode === 'loading' || !mapContainerRef.current) return

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: viewRef.current.center,
        zoom: viewRef.current.zoom,
        zoomControl: false,
      })

      L.control.zoom({ position: 'bottomright' }).addTo(map)

      map.on('mousemove', (e) => {
        setCoords({
          lat: e.latlng.lat,
          lng: e.latlng.lng,
          zoom: map.getZoom(),
        })
      })

      map.on('zoomend', () => {
        const c = map.getCenter()
        setCoords((prev) => ({
          ...prev,
          lat: prev.lat ?? c.lat,
          lng: prev.lng ?? c.lng,
          zoom: map.getZoom(),
        }))
      })

      mapInstanceRef.current = map
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
        tileLayerRef.current = null
        geojsonLayerRef.current = null
        markersLayerRef.current = null
      }
    }
  }, [qgisMode])

  useEffect(() => {
    viewRef.current = { center, zoom }
    const map = mapInstanceRef.current
    if (!map || qgisMode === 'qgisweb' || qgisMode === 'loading') return
    map.setView(center, zoom, { animate: true })
    setCoords({ lat: center[0], lng: center[1], zoom })
  }, [center, zoom, qgisMode])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || qgisMode === 'qgisweb' || qgisMode === 'loading') return

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current)
    }

    const selected = BASEMAPS[basemap]
    tileLayerRef.current = L.tileLayer(selected.url, {
      attribution: selected.attribution,
      maxZoom: 19,
      className: selected.className,
    }).addTo(map)
  }, [basemap, qgisMode])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || qgisMode === 'qgisweb' || qgisMode === 'loading') return

    if (markersLayerRef.current) {
      map.removeLayer(markersLayerRef.current)
    }

    const group = L.layerGroup()

    markers.forEach((m) => {
      const isPrimary = m.isPrimary
      const circle = L.circle(m.coords, {
        radius: m.radius || (isPrimary ? 750 : 550),
        color: isPrimary ? '#047857' : '#0284C7',
        weight: isPrimary ? 2 : 1.5,
        dashArray: '5 5',
        fillColor: isPrimary ? '#10B981' : '#38BDF8',
        fillOpacity: isPrimary ? 0.14 : 0.08,
      })

      const pin = L.circleMarker(m.coords, {
        radius: isPrimary ? 7.5 : 6,
        color: '#FFFFFF',
        weight: 2.5,
        fillColor: isPrimary ? '#047857' : '#0284C7',
        fillOpacity: 1,
      })

      pin.bindTooltip(m.label, {
        direction: 'top',
        offset: [0, -8],
        className: 'custom-map-tooltip',
      })

      if (m.description || onSelectMarker) {
        pin.on('click', () => {
          if (onSelectMarker && m.slug) {
            onSelectMarker(m.slug)
          }
        })
      }

      circle.addTo(group)
      pin.addTo(group)
    })

    group.addTo(map)
    markersLayerRef.current = group
  }, [markers, qgisMode, onSelectMarker])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || qgisMode !== 'geojson' || !geojsonData) return

    if (geojsonLayerRef.current) {
      map.removeLayer(geojsonLayerRef.current)
    }

    const layer = L.geoJSON(geojsonData, {
      style: () => ({
        color: '#047857',
        weight: 2,
        fillColor: '#10B981',
        fillOpacity: 0.25,
      }),
      onEachFeature: (feature, lyr) => {
        if (feature.properties) {
          const rows = Object.entries(feature.properties)
            .slice(0, 6)
            .map(
              ([k, v]) =>
                `<div style="font-size:12px;margin-bottom:2px;"><strong>${k}:</strong> ${v}</div>`,
            )
            .join('')
          if (rows) lyr.bindPopup(rows)
        }
      },
    }).addTo(map)

    geojsonLayerRef.current = layer
    const bounds = layer.getBounds()
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [24, 24] })
    }
  }, [geojsonData, qgisMode])

  useEffect(() => {
    const timer = setTimeout(() => {
      mapInstanceRef.current?.invalidateSize()
      syncIframeLayout()
    }, 150)
    return () => clearTimeout(timer)
  }, [isFullscreen, sidebarCollapsed, syncIframeLayout])

  const handleResetView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(center, zoom, { animate: true })
    }
  }

  return (
    <div
      className={`flex flex-col overflow-hidden bg-white ${
        isFullscreen
          ? 'fixed inset-0 z-50'
          : fullViewport
            ? 'relative h-full w-full'
            : 'relative rounded-2xl border border-slate-200/90 shadow-sm'
      }`}
    >
      {/* Compact Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3.5 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {showHomeShortcut && sidebarCollapsed && (
            <Link
              to="/"
              title="Kembali ke Beranda"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Beranda</span>
            </Link>
          )}
          {onToggleSidebar && sidebarCollapsed && (
            <button
              type="button"
              onClick={onToggleSidebar}
              title="Buka panel properti & layer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900"
            >
              <PanelLeftOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Sidebar</span>
            </button>
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-sm font-bold text-slate-900 sm:text-base">{title}</h2>
              {qgisMode === 'loading' || (qgisMode === 'qgisweb' && !isIframeLoaded) ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Memuat Peta...
                </span>
              ) : qgisMode === 'qgisweb' || qgisMode === 'geojson' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-3 w-3" />
                  Peta QGIS Aktif
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/80 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                  <Clock className="h-3 w-3" />
                  Pratinjau Wilayah
                </span>
              )}
              {hoveredVillage && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {hoveredVillage}
                </span>
              )}
            </div>
            {subtitle && <p className="truncate text-xs text-slate-500">{subtitle}</p>}
          </div>
        </div>

        {/* Map Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {qgisMode !== 'qgisweb' && qgisMode !== 'loading' && (
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
              {Object.entries(BASEMAPS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setBasemap(key)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    basemap === key
                      ? 'bg-emerald-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {qgisMode !== 'qgisweb' && qgisMode !== 'loading' && (
            <button
              type="button"
              onClick={handleResetView}
              title="Reset posisi peta"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          {qgisMode === 'qgisweb' && qgisWebUrl && (
            <a
              href={qgisWebUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Tab Baru</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setShowGuide((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Info QGIS</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5 text-slate-700 transition-colors hover:bg-slate-100"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Map Body */}
      <div
        className={`relative w-full bg-slate-100 ${
          isFullscreen || fullViewport ? 'min-h-0 flex-1' : heightClass
        }`}
      >
        {qgisMode === 'qgisweb' ? (
          <iframe
            ref={iframeRef}
            key={qgisWebUrl}
            src={qgisWebUrl}
            title={title}
            onLoad={syncIframeLayout}
            className={`h-full w-full border-0 transition-opacity duration-300 ${
              isIframeLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div ref={mapContainerRef} className="z-0 h-full w-full" />
        )}

        {/* Animated Loading Overlay */}
        {(qgisMode === 'loading' || (qgisMode === 'qgisweb' && !isIframeLoaded)) && (
          <div className="absolute inset-0 z-[450] flex flex-col items-center justify-center bg-[#F8FAFC]/95 px-6 text-center backdrop-blur-xs">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30" />
              <span className="absolute inset-1 animate-spin rounded-full border-2 border-emerald-200 border-t-emerald-700" />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-emerald-900 text-white shadow-md">
                <MapPin className="h-5 w-5" />
              </div>
            </div>

            <h3 className="mt-5 text-sm font-extrabold text-slate-900 sm:text-base">
              Memuat {title}...
            </h3>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
              Menyiapkan layer batas wilayah, jaringan jalan, bangunan, dan titik lokasi dari QGIS.
            </p>

            <div className="mt-5 h-1.5 w-48 overflow-hidden rounded-full bg-emerald-100">
              <div className="animate-map-loading-bar h-full w-1/3 rounded-full bg-emerald-700" />
            </div>
          </div>
        )}

        {/* Preview Notice */}
        {qgisMode === 'preview' && (
          <div className="pointer-events-none absolute left-3 top-3 z-[400] max-w-sm">
            <div className="pointer-events-auto rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm">
              <div className="flex items-start gap-2.5">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div className="text-xs leading-relaxed text-slate-600">
                  <span className="font-bold text-slate-900">Mode Pratinjau Wilayah.</span>{' '}
                  Folder peta QGIS belum ditemukan di{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px] font-semibold text-slate-900">
                    {qgisWebUrl?.replace(/^\//, '')}
                  </code>
                  .
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QGIS Info Modal */}
        {showGuide && (
          <div className="absolute inset-0 z-[500] flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs">
            <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-white">
                    <Info className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Informasi Sumber Peta QGIS
                    </h3>
                    <p className="text-xs text-slate-500">
                      Direktori sumber: <code className="font-semibold">maps/</code>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="font-bold text-slate-900">Path Ekspor QGIS2Web</p>
                  <p className="mt-1">
                    Target:{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-emerald-800 ring-1 ring-slate-200">
                      {qgisWebUrl?.replace(/^\//, '')}
                    </code>
                  </p>
                  <p className="mt-1.5">
                    Status:{' '}
                    <strong className={qgisMode === 'qgisweb' ? 'text-emerald-700' : 'text-amber-700'}>
                      {qgisMode === 'qgisweb'
                        ? 'Terhubung & Aktif'
                        : 'Belum tersedia (Mode Pratinjau)'}
                    </strong>
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="font-bold text-slate-900">Alternatif Layer GeoJSON (EPSG:4326)</p>
                  <p className="mt-1">
                    Simpan file GeoJSON di{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-emerald-800 ring-1 ring-slate-200">
                      {geojsonUrl?.replace(/^\//, '')}
                    </code>
                    .
                  </p>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/70 px-4 py-1.5 text-[11px] font-medium text-slate-500 tabular-nums">
        {qgisMode === 'qgisweb' ? (
          <div className="truncate">Sumber: QGIS2Web ({qgisWebUrl})</div>
        ) : (
          <div className="flex items-center gap-4">
            <span>LAT: {coords.lat.toFixed(5)}°</span>
            <span>LNG: {coords.lng.toFixed(5)}°</span>
            <span>Zoom {coords.zoom}</span>
          </div>
        )}
        <div>EPSG:4326 • WGS 84 • Kab. Banyumas</div>
      </div>
    </div>
  )
}
