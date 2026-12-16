import { useMemo, useState } from 'react'
import {
  Search,
  X,
  MapPin,
  Route,
  Building2,
  Map as MapIcon,
  Eye,
  EyeOff,
  PanelLeftClose,
  Info,
  Crosshair,
  Loader2,
} from 'lucide-react'

const CATEGORY_TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'desa', label: 'Wilayah' },
  { id: 'titik', label: 'Tempat' },
  { id: 'jalan', label: 'Jalan & Sungai' },
]

const LAYER_GROUPS = [
  { key: 'desa', title: 'Batas Desa & Wilayah' },
  { key: 'jalan', title: 'Jaringan Jalan & Sungai' },
  { key: 'titik', title: 'Titik Fasilitas & Tempat' },
  { key: 'bangunan', title: 'Bangunan & Permukiman' },
]

function CategoryIcon({ category }) {
  if (category === 'desa') return <MapIcon className="h-3.5 w-3.5 text-emerald-700" />
  if (category === 'jalan') return <Route className="h-3.5 w-3.5 text-amber-600" />
  if (category === 'bangunan') return <Building2 className="h-3.5 w-3.5 text-slate-500" />
  return <MapPin className="h-3.5 w-3.5 text-teal-700" />
}

export default function MapPropertySidebar({
  headerSlot,
  features = [],
  layers = [],
  infoSlot,
  onSelectFeature,
  onHoverVillage,
  onToggleLayer,
  hoveredVillage,
  onCollapse,
  isLoadingFeatures = false,
}) {
  const [activePanel, setActivePanel] = useState('properti') // 'properti' | 'layer' | 'info'
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)

  const hasDesaCategory = useMemo(
    () => features.some((f) => f.category === 'desa'),
    [features],
  )

  const visibleCategoryTabs = useMemo(
    () => (hasDesaCategory ? CATEGORY_TABS : CATEGORY_TABS.filter((c) => c.id !== 'desa')),
    [hasDesaCategory],
  )

  const filteredFeatures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return features.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.layerLabel.toLowerCase().includes(q)
      )
    })
  }, [features, categoryFilter, searchQuery])

  const groupedLayers = useMemo(() => {
    return LAYER_GROUPS.map((g) => ({
      ...g,
      items: layers.filter((l) => l.category === g.key),
    })).filter((g) => g.items.length > 0)
  }, [layers])

  return (
    <aside className="flex h-full w-full flex-col border-b border-slate-200 bg-white lg:w-[360px] lg:shrink-0 lg:border-b-0 lg:border-r xl:w-[390px]">
      {/* Top Header */}
      <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">{headerSlot}</div>
          {onCollapse && (
            <button
              type="button"
              onClick={onCollapse}
              title="Sembunyikan sidebar"
              className="hidden shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:inline-flex"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* 3 Main Sidebar Tabs */}
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setActivePanel('properti')}
            className={`rounded-lg px-2 py-1.5 text-xs font-bold transition-colors ${
              activePanel === 'properti'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Properti ({features.length})
          </button>
          <button
            type="button"
            onClick={() => setActivePanel('layer')}
            className={`rounded-lg px-2 py-1.5 text-xs font-bold transition-colors ${
              activePanel === 'layer'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Layer ({layers.length})
          </button>
          <button
            type="button"
            onClick={() => setActivePanel('info')}
            className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-bold transition-colors ${
              activePanel === 'info'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Info className="h-3.5 w-3.5" />
            <span>Info</span>
          </button>
        </div>
      </div>

      {/* Panel 1: Properti & Tempat */}
      {activePanel === 'properti' && (
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Search & Filter */}
          <div className="border-b border-slate-100 p-3.5 space-y-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari jalan, desa, tempat, fasilitas..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {visibleCategoryTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    categoryFilter === tab.id
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Feature List */}
          <div className="max-h-[340px] flex-1 overflow-y-auto divide-y divide-slate-100 lg:max-h-none">
            {isLoadingFeatures ? (
              <div className="space-y-3 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Memuat properti &amp; layer peta...</span>
                </div>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="flex animate-pulse items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5"
                  >
                    <div className="h-7 w-7 shrink-0 rounded-lg bg-slate-200" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-3/4 rounded bg-slate-200" />
                      <div className="h-2.5 w-1/2 rounded bg-slate-200/80" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredFeatures.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
                Tidak ada properti yang cocok dengan pencarian Anda.
              </div>
            ) : (
              filteredFeatures.slice(0, 250).map((item) => {
                const isSelected = selectedId === item.id
                const isHovered =
                  hoveredVillage &&
                  item.category === 'desa' &&
                  item.title.toLowerCase() === hoveredVillage.toLowerCase()

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id)
                      onSelectFeature?.(item)
                    }}
                    onMouseEnter={() => {
                      if (item.category === 'desa') onHoverVillage?.(item.title, true)
                    }}
                    onMouseLeave={() => {
                      if (item.category === 'desa') onHoverVillage?.(item.title, false)
                    }}
                    className={`flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors ${
                      isHovered || isSelected
                        ? 'bg-emerald-50/90'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                        <CategoryIcon category={item.category} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-900">{item.title}</p>
                        <p className="mt-0.5 truncate text-[11px] text-slate-500">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <Crosshair className="mt-1.5 h-3.5 w-3.5 shrink-0 text-slate-300" />
                  </button>
                )
              })
            )}
          </div>
        </div>
      )}

      {/* Panel 2: Layer Toggles */}
      {activePanel === 'layer' && (
        <div className="max-h-[380px] flex-1 overflow-y-auto p-3.5 space-y-4 lg:max-h-none">
          {groupedLayers.length === 0 ? (
            <div className="p-4 text-center text-xs text-slate-500">
              Layer peta sedang dimuat...
            </div>
          ) : (
            groupedLayers.map((group) => (
              <div key={group.key}>
                <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {group.title}
                </p>
                <div className="mt-2 space-y-1.5">
                  {group.items.map((layer) => (
                    <button
                      key={layer.layerVar}
                      type="button"
                      onClick={() => onToggleLayer?.(layer.layerVar, !layer.visible)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                        layer.visible
                          ? 'border-emerald-200 bg-emerald-50/60 text-slate-900'
                          : 'border-slate-200 bg-slate-50 text-slate-400'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{layer.label}</p>
                        <p className="text-[10px] text-slate-400 tabular-nums">
                          {layer.featureCount} fitur
                        </p>
                      </div>
                      {layer.visible ? (
                        <Eye className="h-4 w-4 shrink-0 text-emerald-700" />
                      ) : (
                        <EyeOff className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Panel 3: Info Wilayah */}
      {activePanel === 'info' && (
        <div className="max-h-[380px] flex-1 overflow-y-auto p-4 lg:max-h-none">
          {infoSlot}
        </div>
      )}
    </aside>
  )
}
