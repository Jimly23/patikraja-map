const LAYER_LABEL_OVERRIDES = {
  DesaSidaboa: 'Desa Sidabowa',
  DesaSidabowaPoli: 'Poligon Sidabowa',
  DesaKaranganyar: 'Desa Karanganyar',
  DesaKedungwuluhKidul: 'Desa Kedungwuluh Kidul',
  DesaKedungwuluhLor: 'Desa Kedungwuluh Lor',
  DesaKedungrandu: 'Desa Kedungrandu',
  DesaKedungringin: 'Desa Kedungringin',
  DesaWlaharKulon: 'Desa Wlahar Kulon',
  DesaSokawera: 'Desa Sokawera',
  DesaSawanganWetan: 'Desa Sawangan Wetan',
  DesaPegalongan: 'Desa Pegalongan',
  DesaPatikraja: 'Desa Patikraja',
  DesaNotog: 'Desa Notog',
  DesaKarangendep: 'Desa Karangendep',
  Jalan_Rapi: 'Jalan Kecamatan',
  JalanSungai: 'Jaringan Jalan & Sungai',
  JalanKedungwuluhKidul: 'Jalan Kedungwuluh Kidul',
  JalanKedungwuluhLor: 'Jalan Kedungwuluh Lor',
  JalanKaranganyar: 'Jalan Karanganyar',
  SungaiKedungwuluhKidul: 'Sungai Kedungwuluh Kidul',
  SungaiKedungwuluhLor: 'Sungai Kedungwuluh Lor',
  SungaiKaranganyar: 'Sungai Karanganyar',
  BangunanSidabowa: 'Bangunan Sidabowa',
  Bangunankaranganyar: 'Bangunan Karanganyar',
  bangunanlor: 'Bangunan Kedungwuluh Lor',
  Bangu8nankidul: 'Bangunan Kedungwuluh Kidul',
  Batas_RW: 'Batas RW',
  Batas_RW_RT: 'Batas RW / RT',
  Poligonpenting: 'Poligon Penting',
  Wisata: 'Wisata',
  Pemukiman: 'Permukiman',
  TokoResto: 'Toko & Resto',
  Kesehatan: 'Kesehatan',
  UMUM: 'Fasilitas Umum',
  Jasa: 'Layanan & Jasa',
  PointPendidikan: 'Pendidikan',
  Perkantoran: 'Perkantoran',
  PointIbadah: 'Tempat Ibadah',
  PointPeternakan: 'Peternakan',
  Pemakaman: 'Pemakaman',
  PointUmum3Desa: 'Fasilitas Umum (3 Desa)',
  PointPerkantoran3Desa: 'Perkantoran (3 Desa)',
  PointPendidikan3Desa: 'Pendidikan (3 Desa)',
  PointIbadah3Desa: 'Tempat Ibadah (3 Desa)',
}

function cleanBaseName(layerVar) {
  return layerVar.replace(/^layer_/, '').replace(/_\d+$/, '')
}

function formatLayerLabel(layerVar) {
  const base = cleanBaseName(layerVar)
  if (LAYER_LABEL_OVERRIDES[base]) return LAYER_LABEL_OVERRIDES[base]
  return base
    .replace(/^Point/, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/_/g, ' ')
    .trim()
}

function classifyLayer(layerVar) {
  const base = cleanBaseName(layerVar)
  if (/^Desa/i.test(base) && !/Poli$/i.test(base)) return 'desa'
  if (/^Batas_RW/i.test(base)) return 'desa'
  if (/Jalan|Sungai/i.test(base)) return 'jalan'
  if (/Point|Wisata|TokoResto|Kesehatan|UMUM|Jasa|Perkantoran|Pemakaman|Pemukiman/i.test(base)) {
    return 'titik'
  }
  return 'bangunan'
}

function formatRtRwName(props) {
  if (!props) return null
  if (props['Nama Rt']) {
    const rt = String(props['Nama Rt']).trim()
    const rw = props['id rw'] ? String(props['id rw']).trim() : ''
    if (rt.includes('/')) {
      const [rtPart, rwPart] = rt.split('/')
      return `RT ${rtPart} / RW ${rwPart || rw}`
    }
    return rw ? `RT ${rt} / RW ${rw}` : `RT ${rt}`
  }
  if (props['Nama Rw']) {
    return String(props['Nama Rw']).trim()
  }
  return null
}

function extractFeatureName(props, fallbackLabel, category) {
  if (!props) return null
  const rtRw = formatRtRwName(props)
  if (rtRw) return rtRw

  const candidates = [
    props.Nama,
    props.NamaPendid,
    props['Nama Point'],
    props['Nama Tempa'],
    props['Nama Tempat'],
    props.NamaSungai,
    props.nama,
    props.kel_desa,
    props.ori_name,
    props.Name,
    props.name,
  ]
  for (const val of candidates) {
    if (val !== null && val !== undefined && String(val).trim() !== '') {
      return String(val).trim()
    }
  }
  if (category === 'jalan' && props.Kelas) {
    return `${fallbackLabel} (${props.Kelas})`
  }
  if (category === 'desa') return fallbackLabel
  return null
}

function extractFeatureSubtitle(props, layerLabel) {
  if (!props) return layerLabel
  const parts = []
  const jenis = props.Jenis || props.Kelas || props.subtype
  const alamat = props.ALamat || props.Alamat || props.Desa || props.kecamata
  const panjang = props.Panjang_m ? `${Math.round(Number(props.Panjang_m))} m` : null

  if (jenis && String(jenis).trim()) parts.push(String(jenis).trim())
  if (alamat && String(alamat).trim()) parts.push(String(alamat).trim())
  if (panjang) parts.push(panjang)

  return parts.length > 0 ? parts.join(' • ') : layerLabel
}

export function extractQgisMapData(win) {
  if (!win || !win.map) {
    return { layers: [], features: [] }
  }

  const layerKeys = Object.keys(win).filter(
    (k) => k.startsWith('layer_') && win[k] && typeof win[k].eachLayer === 'function',
  )

  const layers = []
  const features = []
  const seenKeys = new Set()

  layerKeys.forEach((layerVar) => {
    const group = win[layerVar]
    const category = classifyLayer(layerVar)
    const label = formatLayerLabel(layerVar)
    const visible = win.map.hasLayer(group)

    let count = 0
    const seenInLayer = new Set()

    group.eachLayer((child) => {
      count += 1
      const props = child?.feature?.properties
      const name = extractFeatureName(props, label, category)
      if (!name) return

      // Skip unlabeled unnamed building clutter unless named
      if (category === 'bangunan' && !props?.Nama && !props?.['Nama Tempa']) return

      const dedupeKey = `${category}:${layerVar}:${name}:${props?.fid || ''}`
      if (seenInLayer.has(dedupeKey) || seenKeys.has(`${category}:${name}:${props?.ALamat || props?.Alamat || ''}`)) {
        return
      }
      seenInLayer.add(dedupeKey)
      seenKeys.add(`${category}:${name}:${props?.ALamat || props?.Alamat || ''}`)

      features.push({
        id: `${layerVar}-${count}`,
        title: name,
        subtitle: extractFeatureSubtitle(props, label),
        category,
        layerVar,
        layerLabel: label,
        targetLayer: child,
        parentGroup: group,
      })
    })

    layers.push({
      layerVar,
      label,
      category,
      visible,
      featureCount: count,
    })
  })

  // Sort features cleanly: Desa first, then Titik, then Jalan, then Bangunan
  const order = { desa: 0, titik: 1, jalan: 2, bangunan: 3 }
  features.sort((a, b) => {
    const diff = (order[a.category] ?? 9) - (order[b.category] ?? 9)
    if (diff !== 0) return diff
    return a.title.localeCompare(b.title, 'id')
  })

  return { layers, features }
}

export function toggleQgisLayer(win, layerVar, shouldShow) {
  if (!win || !win.map || !win[layerVar]) return false
  const group = win[layerVar]
  if (shouldShow) {
    if (!win.map.hasLayer(group)) win.map.addLayer(group)
  } else if (win.map.hasLayer(group)) {
    win.map.removeLayer(group)
  }
  return win.map.hasLayer(group)
}

export function focusFeatureOnMap(win, item) {
  if (!win || !win.map || !item) return

  if (item.parentGroup && !win.map.hasLayer(item.parentGroup)) {
    win.map.addLayer(item.parentGroup)
  }

  if (item.category === 'desa' && typeof win.__zoomToVillage === 'function') {
    win.__zoomToVillage(item.title)
    return
  }

  const target = item.targetLayer
  if (!target) return

  if (typeof target.getLatLng === 'function') {
    win.map.setView(target.getLatLng(), Math.max(win.map.getZoom(), 17), { animate: true })
  } else if (typeof target.getBounds === 'function') {
    const bounds = target.getBounds()
    if (bounds && bounds.isValid()) {
      win.map.fitBounds(bounds, { padding: [48, 48], maxZoom: 17 })
    }
  }

  if (typeof target.openPopup === 'function') {
    setTimeout(() => {
      try {
        target.openPopup()
      } catch {
        // Ignore popup open errors on hidden layers
      }
    }, 220)
  }
}

export function highlightVillageInMap(win, name, active) {
  if (!win || typeof win.__highlightVillage !== 'function') return
  win.__highlightVillage(name, active)
}
