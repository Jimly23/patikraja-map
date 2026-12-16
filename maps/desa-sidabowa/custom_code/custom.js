/* qgis2web custom JavaScript. Loaded after the generated map scripts. */
(function () {
  var registry = {};
  var activeFeatureKey = null;
  var zoomHighlightTimer = null;

  function saveOriginalStyle(layer) {
    if (layer._patikrajaOrigStyle) return;
    var o = layer.options || {};
    layer._patikrajaOrigStyle = {
      color: o.color !== undefined ? o.color : '#3388ff',
      weight: o.weight !== undefined ? o.weight : 1,
      dashArray: o.dashArray !== undefined ? o.dashArray : null,
      opacity: o.opacity !== undefined ? o.opacity : 1,
      fill: o.fill !== undefined ? o.fill : true,
      fillColor: o.fillColor !== undefined ? o.fillColor : 'transparent',
      fillOpacity: o.fillOpacity !== undefined ? o.fillOpacity : 0.4,
    };
  }

  function applyFeatureHighlight(layer, active) {
    if (!layer || typeof layer.setStyle !== 'function') return;
    saveOriginalStyle(layer);
    if (active) {
      layer.setStyle({
        color: '#064E3B',
        weight: 3,
        dashArray: null,
        opacity: 1,
        fill: true,
        fillColor: '#10B981',
        fillOpacity: 0.45,
      });
    } else {
      layer.setStyle(layer._patikrajaOrigStyle);
    }
  }

  function clearAllHighlights(exceptKey) {
    Object.keys(registry).forEach(function (key) {
      if (exceptKey && key === exceptKey) return;
      applyFeatureHighlight(registry[key].layer, false);
    });
    if (!exceptKey) {
      activeFeatureKey = null;
      if (typeof window.__onVillageHover === 'function') {
        window.__onVillageHover(null);
      }
    }
  }

  function setActiveFeature(key) {
    if (activeFeatureKey === key) return;
    clearAllHighlights(key);
    activeFeatureKey = key;
    if (key && registry[key]) {
      applyFeatureHighlight(registry[key].layer, true);
      if (typeof window.__onVillageHover === 'function') {
        window.__onVillageHover(registry[key].label);
      }
    }
  }

  function formatRtLabel(props) {
    if (!props) return null;
    var rt = props['Nama Rt'] ? String(props['Nama Rt']).trim() : '';
    var rw = props['id rw'] ? String(props['id rw']).trim() : '';
    if (rt && rt.indexOf('/') !== -1) {
      var parts = rt.split('/');
      return 'RT ' + parts[0] + ' / RW ' + (parts[1] || rw);
    }
    if (rt && rw) return 'RT ' + rt + ' / RW ' + rw;
    if (rt) return 'RT ' + rt;
    if (rw) return 'RW ' + rw;
    return null;
  }

  function formatRwLabel(props) {
    if (!props) return null;
    var rw = props['Nama Rw'] ? String(props['Nama Rw']).trim() : '';
    if (rw) return rw;
    if (props.id !== undefined && props.id !== null) return 'RW ' + props.id;
    return null;
  }

  function bindPolygonGroup(group, getLabel, prefix) {
    if (!group || typeof group.eachLayer !== 'function') return;

    group.eachLayer(function (layer) {
      var props = layer.feature && layer.feature.properties;
      var label = getLabel(props);
      if (!label) return;

      var key = (prefix + ':' + label).toLowerCase();
      registry[key] = { layer: layer, group: group, label: label };

      saveOriginalStyle(layer);

      if (typeof layer.bindTooltip === 'function') {
        layer.bindTooltip(label, {
          sticky: true,
          direction: 'top',
          offset: [0, -10],
          className: 'patikraja-area-tooltip',
        });
      }

      layer.on('mouseover', function () {
        if (zoomHighlightTimer) {
          clearTimeout(zoomHighlightTimer);
          zoomHighlightTimer = null;
        }
        setActiveFeature(key);
      });

      layer.on('mouseout', function () {
        if (activeFeatureKey === key) {
          clearAllHighlights(null);
        }
      });
    });
  }

  // Bind both RT (top) and RW (underneath) polygon layers in Desa Sidabowa
  bindPolygonGroup(window.layer_Batas_RW_RT_6, formatRtLabel, 'rt');
  bindPolygonGroup(window.layer_Batas_RW_5, formatRwLabel, 'rw');

  if (window.map && typeof window.map.on === 'function') {
    window.map.on('mouseout', function () {
      clearAllHighlights(null);
    });
  }

  document.addEventListener('mouseleave', function () {
    clearAllHighlights(null);
  });

  function findKeyByLabel(label) {
    if (!label) return null;
    var target = String(label).toLowerCase();
    var keys = Object.keys(registry);
    for (var i = 0; i < keys.length; i++) {
      if (registry[keys[i]].label.toLowerCase() === target) {
        return keys[i];
      }
    }
    return null;
  }

  window.__highlightVillage = function (label, active) {
    if (!label) {
      clearAllHighlights(null);
      return;
    }
    var key = findKeyByLabel(label);
    if (!key) return;
    if (active) {
      setActiveFeature(key);
    } else if (activeFeatureKey === key) {
      clearAllHighlights(null);
    }
  };

  window.__zoomToVillage = function (label) {
    if (!label || !window.map) return;
    var key = findKeyByLabel(label);
    if (!key) return;
    var entry = registry[key];

    if (entry.group && !window.map.hasLayer(entry.group)) {
      window.map.addLayer(entry.group);
    }
    if (typeof entry.layer.getBounds === 'function') {
      var bounds = entry.layer.getBounds();
      if (bounds && bounds.isValid()) {
        window.map.fitBounds(bounds, { padding: [36, 36] });
      }
    }
    setActiveFeature(key);
    if (zoomHighlightTimer) clearTimeout(zoomHighlightTimer);
    zoomHighlightTimer = setTimeout(function () {
      if (activeFeatureKey === key) {
        clearAllHighlights(null);
      }
    }, 1500);
  };
})();
