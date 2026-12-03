import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import {
  Maximize2,
  Minimize2,
  RotateCcw,
  Layers,
  Info,
  X,
  FileCode2,
  Map as MapIcon,
  CheckCircle2,
  Clock,
} from 'lucide-react'

const BASEMAPS = {
  osm: {
    label: 'OpenStreetMap',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    className: '',
  },
  minimal: {
    label: 'Minimalis',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    className: 'grayscale-[55%] brightness-[1.04] contrast-[0.94]',
  },
  satellite: {
    label: 'Citra Satelit',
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
  markers = [],
  onSelectMarker,
  heightClass = 'h-[480px] sm:h-[560px]',
}) {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const tileLayerRef = useRef(null)
  const geojsonLayerRef = useRef(null)
  const markersLayerRef = useRef(null)
  const viewRef = useRef({ center, zoom })

  const [basemap, setBasemap] = useState('osm')
  const [coords, setCoords] = useState({ lat: center[0], lng: center[1], zoom })
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [qgisMode, setQgisMode] = useState('loading') // 'loading' | 'qgisweb' | 'geojson' | 'preview'
  const [geojsonData, setGeojsonData] = useState(null)

  // Check if QGIS2Web export or GeoJSON file exists in public/maps/
  useEffect(() => {
    let cancelled = false

    async function detectQgisSources() {
      setQgisMode('loading')
      setGeojsonData(null)

      // 1. Check QGIS2Web HTML export first
      if (qgisWebUrl) {
        try {
          const res = await fetch(qgisWebUrl, { method: 'GET' })
          if (res.ok) {
            const text = await res.text()
            const isSpaFallback = text.includes('<div id="root"></div>')
            if (!isSpaFallback && (text.includes('qgis2web') || text.includes('L.map') || text.includes('ol.Map'))) {
              if (!cancelled) setQgisMode('qgisweb')
              return
            }
          }
        } catch {
          // Ignore network/file absence and fall through
        }
      }

      // 2. Check GeoJSON export from QGIS
      if (geojsonUrl) {
        try {
          const res = await fetch(geojsonUrl, { method: 'GET' })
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
  }, [geojsonUrl, qgisWebUrl])

  // Initialize Leaflet map when not in qgisweb iframe mode
  useEffect(() => {
    if (qgisMode === 'qgisweb' || !mapContainerRef.current) return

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

  // Update center & zoom cleanly when props change
  useEffect(() => {
    viewRef.current = { center, zoom }
    const map = mapInstanceRef.current
    if (!map || qgisMode === 'qgisweb') return
    map.setView(center, zoom, { animate: true })
    setCoords({ lat: center[0], lng: center[1], zoom })
  }, [center, zoom, qgisMode])

  // Update basemap tile layer
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || qgisMode === 'qgisweb') return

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

  // Render markers & reference circles
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || qgisMode === 'qgisweb') return

    if (markersLayerRef.current) {
      map.removeLayer(markersLayerRef.current)
    }

    const group = L.layerGroup()

    markers.forEach((m) => {
      const isPrimary = m.isPrimary
      const circle = L.circle(m.coords, {
        radius: m.radius || (isPrimary ? 750 : 550),
        color: isPrimary ? '#0F766E' : '#0284C7',
        weight: isPrimary ? 2 : 1.5,
        dashArray: '6 5',
        fillColor: isPrimary ? '#14B8A6' : '#38BDF8',
        fillOpacity: isPrimary ? 0.14 : 0.08,
      })

      const pin = L.circleMarker(m.coords, {
        radius: isPrimary ? 8 : 6.5,
        color: '#FFFFFF',
        weight: 2.5,
        fillColor: isPrimary ? '#0F766E' : '#0284C7',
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

  // Render GeoJSON from QGIS if available
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || qgisMode !== 'geojson' || !geojsonData) return

    if (geojsonLayerRef.current) {
      map.removeLayer(geojsonLayerRef.current)
    }

    const layer = L.geoJSON(geojsonData, {
      style: () => ({
        color: '#0F766E',
        weight: 2,
        fillColor: '#14B8A6',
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

  // Recalculate map size on fullscreen toggle
  useEffect(() => {
    const timer = setTimeout(() => {
      mapInstanceRef.current?.invalidateSize()
    }, 150)
    return () => clearTimeout(timer)
  }, [isFullscreen])

  const handleResetView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(center, zoom, { animate: true })
    }
  }

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${
        isFullscreen ? 'fixed inset-3 z-50 flex flex-col shadow-2xl' : 'relative'
      }`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <MapIcon className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 sm:text-base">{title}</h2>
              {qgisMode === 'qgisweb' || qgisMode === 'geojson' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <CheckCircle2 className="h-3 w-3" />
                  Layer QGIS Aktif
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
                  <Clock className="h-3 w-3" />
                  Menunggu Ekspor QGIS
                </span>
              )}
            </div>
            {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
          </div>
        </div>

        {/* Map Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {qgisMode !== 'qgisweb' && (
            <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {Object.entries(BASEMAPS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setBasemap(key)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    basemap === key
                      ? 'bg-white text-teal-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {qgisMode !== 'qgisweb' && (
            <button
              type="button"
              onClick={handleResetView}
              title="Reset posisi peta"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowGuide((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50/70 px-2.5 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100"
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>Slot QGIS</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 transition-colors hover:bg-slate-50"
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
      <div className={`relative w-full ${isFullscreen ? 'flex-1' : heightClass}`}>
        {qgisMode === 'qgisweb' ? (
          <iframe
            src={qgisWebUrl}
            title={title}
            className="h-full w-full border-0"
            loading="lazy"
          />
        ) : (
          <div ref={mapContainerRef} className="h-full w-full z-0" />
        )}

        {/* Floating Info Banner when still in preview mode */}
        {qgisMode === 'preview' && (
          <div className="pointer-events-none absolute left-3 top-3 z-[400] max-w-sm">
            <div className="pointer-events-auto rounded-xl border border-slate-200/90 bg-white/92 px-3.5 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur-md">
              <div className="flex items-start gap-2.5">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div className="text-xs leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-900">Mode Pratinjau Wilayah.</span>{' '}
                  Peta QGIS sedang dalam proses pembuatan. Setelah selesai, taruh file ekspor ke{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px] text-teal-800">
                    public{geojsonUrl}
                  </code>{' '}
                  atau folder{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px] text-teal-800">
                    qgis2web
                  </code>
                  .
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QGIS Integration Modal / Drawer */}
        {showGuide && (
          <div className="absolute inset-0 z-[500] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
            <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Info className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Integrasi Peta QGIS ke Halaman Ini
                    </h3>
                    <p className="text-xs text-slate-500">
                      Otomatis aktif begitu file ditempatkan di folder public/maps/
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="font-semibold text-slate-900">
                    Opsi 1 — Ekspor Plugin QGIS2Web (HTML + Layers)
                  </p>
                  <p className="mt-1">
                    Salin folder hasil ekspor <code className="font-semibold">qgis2web</code> ke{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 text-teal-800 ring-1 ring-slate-200">
                      public{qgisWebUrl}
                    </code>
                    . Sistem akan langsung menampilkannya sebagai peta QGIS interaktif penuh.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="font-semibold text-slate-900">
                    Opsi 2 — Ekspor Layer GeoJSON (EPSG:4326)
                  </p>
                  <p className="mt-1">
                    Ekspor layer poligon/jalan/titik dari QGIS ke format GeoJSON lalu simpan di{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 text-teal-800 ring-1 ring-slate-200">
                      public{geojsonUrl}
                    </code>
                    . Peta Leaflet ini otomatis merender layer &amp; pop-up atributnya.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
                >
                  Mengerti
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-4 font-mono">
          <span>LAT: {coords.lat.toFixed(5)}</span>
          <span>LNG: {coords.lng.toFixed(5)}</span>
          <span>ZOOM: {coords.zoom}</span>
        </div>
        <div>CRS Referensi: EPSG:4326 (WGS 84) • Kab. Banyumas</div>
      </div>
    </div>
  )
}
