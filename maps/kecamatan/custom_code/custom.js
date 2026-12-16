/* qgis2web custom JavaScript. Loaded after the generated map scripts. */
(function () {
  var villageSpecs = [
    { varName: 'layer_DesaSidaboa_4', name: 'Desa Sidabowa' },
    { varName: 'layer_DesaKaranganyar_23', name: 'Desa Karanganyar' },
    { varName: 'layer_DesaKedungwuluhKidul_24', name: 'Desa Kedungwuluh Kidul' },
    { varName: 'layer_DesaKedungwuluhLor_25', name: 'Desa Kedungwuluh Lor' },
    { varName: 'layer_DesaKedungrandu_26', name: 'Desa Kedungrandu' },
    { varName: 'layer_DesaKedungringin_27', name: 'Desa Kedungringin' },
    { varName: 'layer_DesaWlaharKulon_28', name: 'Desa Wlahar Kulon' },
    { varName: 'layer_DesaSokawera_29', name: 'Desa Sokawera' },
    { varName: 'layer_DesaSawanganWetan_30', name: 'Desa Sawangan Wetan' },
    { varName: 'layer_DesaPegalongan_31', name: 'Desa Pegalongan' },
    { varName: 'layer_DesaPatikraja_32', name: 'Desa Patikraja' },
    { varName: 'layer_DesaNotog_33', name: 'Desa Notog' },
    { varName: 'layer_DesaKarangendep_34', name: 'Desa Karangendep' },
  ];

  var registry = {};
  var activeVillageKey = null;
  var zoomHighlightTimer = null;

  function saveOriginalStyle(child) {
    if (child._patikrajaOrigStyle) return;
    var o = child.options || {};
    child._patikrajaOrigStyle = {
      color: o.color !== undefined ? o.color : '#3388ff',
      weight: o.weight !== undefined ? o.weight : 2,
      dashArray: o.dashArray !== undefined ? o.dashArray : null,
      opacity: o.opacity !== undefined ? o.opacity : 1,
      fill: o.fill !== undefined ? o.fill : true,
      fillColor: o.fillColor !== undefined ? o.fillColor : 'transparent',
      fillOpacity: o.fillOpacity !== undefined ? o.fillOpacity : 0,
    };
  }

  function applyGroupHighlight(group, active) {
    if (!group || typeof group.eachLayer !== 'function') return;
    group.eachLayer(function (child) {
      if (typeof child.setStyle !== 'function') return;
      saveOriginalStyle(child);
      if (active) {
        // Keep border-only overlay sublayers unfilled if original fillOpacity was 0 and fill was false
        var orig = child._patikrajaOrigStyle;
        var shouldFill = orig.fill !== false && !(orig.fillOpacity === 0 && orig.fillColor === 'transparent' && orig.dashArray === '2.0,4.0');
        child.setStyle({
          color: '#064E3B',
          weight: 3.5,
          dashArray: null,
          opacity: 1,
          fill: shouldFill,
          fillColor: shouldFill ? '#10B981' : orig.fillColor,
          fillOpacity: shouldFill ? 0.42 : orig.fillOpacity,
        });
      } else {
        child.setStyle(child._patikrajaOrigStyle);
      }
    });
  }

  function clearAllHighlights(exceptKey) {
    Object.keys(registry).forEach(function (key) {
      if (exceptKey && key === exceptKey) return;
      applyGroupHighlight(registry[key].group, false);
    });
    if (!exceptKey) {
      activeVillageKey = null;
      if (typeof window.__onVillageHover === 'function') {
        window.__onVillageHover(null);
      }
    }
  }

  function setActiveVillage(key) {
    if (activeVillageKey === key) return;
    clearAllHighlights(key);
    activeVillageKey = key;
    if (key && registry[key]) {
      applyGroupHighlight(registry[key].group, true);
      if (typeof window.__onVillageHover === 'function') {
        window.__onVillageHover(registry[key].name);
      }
    }
  }

  villageSpecs.forEach(function (spec) {
    var group = window[spec.varName];
    if (!group || typeof group.eachLayer !== 'function') return;

    var key = spec.name.toLowerCase();
    registry[key] = { group: group, name: spec.name };

    group.eachLayer(function (child) {
      saveOriginalStyle(child);

      if (typeof child.bindTooltip === 'function') {
        child.bindTooltip(spec.name, {
          sticky: true,
          direction: 'top',
          offset: [0, -10],
          className: 'patikraja-village-tooltip',
        });
      }

      child.on('mouseover', function () {
        if (zoomHighlightTimer) {
          clearTimeout(zoomHighlightTimer);
          zoomHighlightTimer = null;
        }
        setActiveVillage(key);
      });

      child.on('mouseout', function (e) {
        // Only clear if we are actually leaving this village (and let mouseover on next village handle switches)
        var related = e && e.originalEvent && e.originalEvent.relatedTarget;
        if (!related || !related.closest || !related.closest('.leaflet-interactive')) {
          clearAllHighlights(null);
        } else if (activeVillageKey === key) {
          clearAllHighlights(null);
        }
      });
    });
  });

  if (window.map && typeof window.map.on === 'function') {
    window.map.on('mouseout', function () {
      clearAllHighlights(null);
    });
  }

  document.addEventListener('mouseleave', function () {
    clearAllHighlights(null);
  });

  window.__highlightVillage = function (name, active) {
    if (!name) {
      clearAllHighlights(null);
      return;
    }
    var key = String(name).toLowerCase();
    if (!registry[key]) return;
    if (active) {
      setActiveVillage(key);
    } else if (activeVillageKey === key) {
      clearAllHighlights(null);
    }
  };

  window.__zoomToVillage = function (name) {
    if (!name || !window.map) return;
    var key = String(name).toLowerCase();
    var entry = registry[key];
    if (!entry) return;

    if (!window.map.hasLayer(entry.group)) {
      window.map.addLayer(entry.group);
    }
    if (typeof entry.group.getBounds === 'function') {
      var bounds = entry.group.getBounds();
      if (bounds && bounds.isValid()) {
        window.map.fitBounds(bounds, { padding: [36, 36] });
      }
    }
    setActiveVillage(key);
    if (zoomHighlightTimer) clearTimeout(zoomHighlightTimer);
    zoomHighlightTimer = setTimeout(function () {
      if (activeVillageKey === key) {
        clearAllHighlights(null);
      }
    }, 1500);
  };
})();
