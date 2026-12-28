/* ==========================================================================
   SENTRY — Real Free Map Controller (Leaflet + CARTO/OSM) & SVG Blueprints
   License: Leaflet (BSD-2-Clause), CARTO Basemaps + OpenStreetMap (Free, no key)
   ========================================================================== */

(function () {
  const TILE_OSM   = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const TILE_ESRI  = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
  const TILE_ATTR  = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';

  const activeMaps = new Map();

  function isDarkMode() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function tileUrl() {
    return TILE_OSM;
  }

  function destroyMap(elId) {
    const existing = activeMaps.get(elId);
    if (existing && existing.map) {
      try { existing.map.remove(); } catch (_) {}
    }
    activeMaps.delete(elId);
  }

  function destroyAll() {
    for (const [id] of activeMaps) {
      destroyMap(id);
    }
  }

  function syncTheme() {
    const url = tileUrl();
    for (const entry of activeMaps.values()) {
      if (entry.tiles) {
        entry.tiles.setUrl(url);
      }
    }
  }

  function createPinIcon(cls, innerHtml, size) {
    const sz = size || 30;
    return window.L.divIcon({
      className: 'sentry-leaflet-icon',
      html: `<div class="sm-pin ${cls}">${innerHtml}</div>`,
      iconSize: [sz, sz],
      iconAnchor: [sz / 2, sz / 2],
      popupAnchor: [0, -sz / 2 - 4]
    });
  }

  function modeMiniIcon(mode) {
    if (window.SentryIcons) {
      return window.SentryIcons.get(mode === 'plane' ? 'plane' : mode === 'ship' ? 'ship' : mode === 'van' ? 'van' : 'truck', 'ic-xs');
    }
    return '';
  }

  function offlineFallback(el, title) {
    el.innerHTML = `
      <div class="empty-box" style="height:100%;justify-content:center;">
        <strong>${title}</strong>
        <span>Interactive map tiles require an internet connection (OpenStreetMap / CARTO).</span>
      </div>
    `;
  }

  function baseMap(elId, center, zoom) {
    destroyMap(elId);
    const el = document.getElementById(elId);
    if (!el) return null;
    if (!window.L) {
      offlineFallback(el, 'Live Map Offline');
      return null;
    }

    const map = window.L.map(el, {
      center: center || [28, 12],
      zoom: zoom || 2,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
      worldCopyJump: true
    });

    const tiles = window.L.tileLayer(tileUrl(), {
      attribution: TILE_ATTR,
      maxZoom: 19
    }).addTo(map);

    let switchedFallback = false;
    tiles.on('tileerror', () => {
      if (!switchedFallback) {
        switchedFallback = true;
        tiles.setUrl(TILE_ESRI);
      }
    });

    const entry = { map, tiles };
    activeMaps.set(elId, entry);
    setTimeout(() => { try { map.invalidateSize(); } catch (_) {} }, 60);
    return map;
  }

  function mountOverviewMap(elId, shipments, onSelect) {
    const map = baseMap(elId, [28, 8], 2);
    if (!map) return null;

    const bounds = [];
    const dark = isDarkMode();

    shipments.forEach((s) => {
      const coords = s.routeCoords || [s.origin.coords, s.destination.coords];
      const curIdx = Math.min(s.progressIdx || 1, coords.length - 1);
      const curPt = coords[curIdx];
      const lineColor = s.status === 'delayed' ? '#fe678a' : s.status === 'customs' ? '#4496c8' : (dark ? '#a896ff' : '#5c49a8');

      window.L.polyline(coords, {
        color: lineColor,
        weight: 2.5,
        opacity: 0.72,
        dashArray: s.status === 'delivered' ? null : '6 6'
      }).addTo(map);

      const pinCls = s.status === 'delayed' ? 'coral' : s.status === 'customs' ? 'sky' : s.status === 'delivered' ? 'accent' : 'dark';
      const marker = window.L.marker(curPt, {
        icon: createPinIcon(pinCls, modeMiniIcon(s.mode), 32)
      }).addTo(map);

      const popupHtml = `
        <div style="min-width:170px;font-family:var(--font-sans);">
          <div style="font-weight:700;font-size:13px;">${s.id} · ${s.statusLabel}</div>
          <div style="font-size:12px;opacity:.78;margin:3px 0 8px;">${s.origin.city} → ${s.destination.city}</div>
          <button type="button" data-map-open="${s.id}" style="padding:5px 11px;border-radius:999px;border:0;background:#322761;color:#fff;font:600 12px var(--font-sans);cursor:pointer;">Track route →</button>
        </div>
      `;
      marker.bindPopup(popupHtml);
      marker.on('popupopen', () => {
        const btn = document.querySelector(`[data-map-open="${s.id}"]`);
        if (btn && onSelect) btn.onclick = () => onSelect(s.id);
      });

      bounds.push(s.origin.coords, s.destination.coords, curPt);
    });

    if (bounds.length >= 2) {
      map.fitBounds(bounds, { padding: [46, 46], maxZoom: 6 });
    }
    return map;
  }

  function drawShipmentCorridor(map, s, padTopLeft, padBottomRight) {
    const coords = s.routeCoords || [s.origin.coords, s.destination.coords];
    const curIdx = Math.min(Math.max(s.progressIdx || 1, 0), coords.length - 1);
    const doneSeg = coords.slice(0, curIdx + 1);
    const remSeg = coords.slice(curIdx);
    const dark = isDarkMode();

    const doneColor = dark ? '#ded6ff' : '#1e183a';
    const remColor = s.status === 'delayed' ? '#fe678a' : s.status === 'customs' ? '#4496c8' : '#755ee0';

    if (doneSeg.length >= 2) {
      window.L.polyline(doneSeg, {
        color: doneColor,
        weight: 4.5,
        opacity: 0.92,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map);
    }

    if (remSeg.length >= 2) {
      window.L.polyline(remSeg, {
        color: remColor,
        weight: 4,
        opacity: 0.85,
        dashArray: '8 9',
        lineCap: 'round'
      }).addTo(map);
    }

    // Origin marker
    window.L.marker(coords[0], {
      icon: createPinIcon('accent', 'A', 28)
    }).addTo(map).bindPopup(`<strong>Origin</strong><br>${s.origin.city}<br><span style="font-size:11px;opacity:.75;">${s.origin.addr}</span>`);

    // Destination marker
    window.L.marker(coords[coords.length - 1], {
      icon: createPinIcon('dark', 'B', 28)
    }).addTo(map).bindPopup(`<strong>Destination</strong><br>${s.destination.city}<br><span style="font-size:11px;opacity:.75;">${s.destination.addr}</span>`);

    // Current carrier arrow marker (uses unified SentryIcons)
    const curPt = coords[curIdx];
    const navCls = s.status === 'delayed' ? 'nav-arrow is-delayed' : 'nav-arrow';
    const trackIc = window.SentryIcons ? window.SentryIcons.get('track', 'ic-sm') : '▲';
    window.L.marker(curPt, {
      icon: createPinIcon(navCls, trackIc, 36),
      zIndexOffset: 500
    }).addTo(map).bindPopup(`<strong>${s.id} · ${s.carrier}</strong><br>${s.nextWaypoint}<br>Speed: ${s.speedKmh} km/h`);

    // Standby swap carrier marker if delayed and swapOption available
    if (s.status === 'delayed' && s.swapOption && s.swapOption.coords) {
      const swapIc = window.SentryIcons ? window.SentryIcons.get('sparkles', 'ic-xs') : '★';
      window.L.marker(s.swapOption.coords, {
        icon: createPinIcon('sky', swapIc, 28)
      }).addTo(map).bindPopup(`<strong>Standby Carrier</strong><br>${s.swapOption.carrier}<br>${s.swapOption.etaGain}`);
    }

    map.fitBounds(coords, {
      paddingTopLeft: padTopLeft || [44, 44],
      paddingBottomRight: padBottomRight || [44, 130],
      maxZoom: 11
    });
  }

  function mountActiveRouteMap(elId, shipment) {
    const map = baseMap(elId, shipment.origin.coords, 6);
    if (!map) return null;
    drawShipmentCorridor(map, shipment, [50, 64], [60, 148]);
    return map;
  }

  function mountDetailRouteMap(elId, shipment) {
    const map = baseMap(elId, shipment.origin.coords, 5);
    if (!map) return null;
    drawShipmentCorridor(map, shipment, [48, 175], [320, 48]);
    return map;
  }

  function zoom(elId, delta) {
    const entry = activeMaps.get(elId);
    if (!entry || !entry.map) return;
    if (delta > 0) entry.map.zoomIn();
    else entry.map.zoomOut();
  }

  // Hairline Technical Vehicle Blueprints (matches Ref Images 2 & 4 in SENTRY palette)
  function vehicleBlueprint(type) {
    const stroke = 'currentColor';
    if (type === 'plane') {
      return `
        <svg class="vehicle-blueprint" viewBox="0 0 360 112" fill="none" aria-label="Cargo aircraft blueprint">
          <g stroke="${stroke}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">
            <path d="M44 64 L276 64 C298 64 316 58 322 54 C314 48 296 44 272 44 L106 44 L76 20 L62 20 L74 44 L44 44 C36 44 30 50 30 54 C30 60 36 64 44 64 Z"/>
            <path d="M138 64 L198 84 L216 84 L182 64"/>
            <path d="M148 44 L186 24 L202 24 L178 44"/>
            <line x1="88" y1="54" x2="288" y2="54" stroke-dasharray="3 5" opacity="0.45"/>
            <rect x="196" y="48" width="16" height="5" rx="2"/>
            <rect x="218" y="48" width="16" height="5" rx="2"/>
            <rect x="240" y="48" width="16" height="5" rx="2"/>
            <circle cx="114" cy="70" r="4"/>
            <circle cx="272" cy="70" r="4"/>
            <line x1="20" y1="96" x2="340" y2="96" stroke-dasharray="4 4" opacity="0.28"/>
          </g>
        </svg>`;
    }
    if (type === 'van') {
      return `
        <svg class="vehicle-blueprint" viewBox="0 0 360 112" fill="none" aria-label="Electric cargo van blueprint">
          <g stroke="${stroke}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.84">
            <path d="M52 78 L52 34 C52 28 57 24 64 24 L224 24 C236 24 248 30 258 42 L292 48 C302 50 308 57 308 66 L308 78 Z"/>
            <path d="M226 30 L254 44 L226 44 Z"/>
            <line x1="220" y1="24" x2="220" y2="78"/>
            <line x1="68" y1="52" x2="208" y2="52" stroke-dasharray="4 4" opacity="0.4"/>
            <rect x="74" y="34" width="128" height="34" rx="4" opacity="0.28"/>
            <circle cx="106" cy="80" r="14" fill="var(--bg-card)"/>
            <circle cx="106" cy="80" r="6"/>
            <circle cx="264" cy="80" r="14" fill="var(--bg-card)"/>
            <circle cx="264" cy="80" r="6"/>
            <line x1="24" y1="96" x2="336" y2="96" stroke-dasharray="4 4" opacity="0.28"/>
          </g>
        </svg>`;
    }
    if (type === 'ship') {
      return `
        <svg class="vehicle-blueprint" viewBox="0 0 360 112" fill="none" aria-label="Container vessel blueprint">
          <g stroke="${stroke}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.84">
            <path d="M36 66 L326 66 L306 88 L56 88 Z"/>
            <rect x="64" y="42" width="44" height="24" rx="2"/>
            <rect x="112" y="42" width="44" height="24" rx="2"/>
            <rect x="160" y="42" width="44" height="24" rx="2"/>
            <rect x="84" y="24" width="44" height="18" rx="2"/>
            <rect x="132" y="24" width="44" height="18" rx="2"/>
            <path d="M226 66 L226 24 L268 24 L276 42 L288 42 L288 66"/>
            <rect x="236" y="30" width="22" height="8" rx="1"/>
            <path d="M24 96 Q 60 90 96 96 T 168 96 T 240 96 T 336 96" opacity="0.35"/>
          </g>
        </svg>`;
    }
    // Default: Heavy Freight Semi-Truck
    return `
      <svg class="vehicle-blueprint" viewBox="0 0 360 112" fill="none" aria-label="Heavy cargo truck blueprint">
        <g stroke="${stroke}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.84">
          <rect x="26" y="22" width="218" height="56" rx="4"/>
          <line x1="70" y1="22" x2="70" y2="78" opacity="0.32"/>
          <line x1="114" y1="22" x2="114" y2="78" opacity="0.32"/>
          <line x1="158" y1="22" x2="158" y2="78" opacity="0.32"/>
          <line x1="202" y1="22" x2="202" y2="78" opacity="0.32"/>
          <path d="M254 78 L254 34 C254 28 258 26 264 26 L300 26 C310 26 318 34 322 48 L330 56 L330 78 Z"/>
          <path d="M278 33 L302 33 C308 33 313 38 316 48 L278 48 Z"/>
          <line x1="244" y1="68" x2="254" y2="68"/>
          <circle cx="64" cy="82" r="11" fill="var(--bg-card)"/>
          <circle cx="64" cy="82" r="4.5"/>
          <circle cx="94" cy="82" r="11" fill="var(--bg-card)"/>
          <circle cx="94" cy="82" r="4.5"/>
          <circle cx="212" cy="82" r="11" fill="var(--bg-card)"/>
          <circle cx="212" cy="82" r="4.5"/>
          <circle cx="298" cy="82" r="11" fill="var(--bg-card)"/>
          <circle cx="298" cy="82" r="4.5"/>
          <line x1="16" y1="96" x2="344" y2="96" stroke-dasharray="4 4" opacity="0.28"/>
        </g>
      </svg>`;
  }

  window.SentryMaps = {
    mountOverviewMap,
    mountActiveRouteMap,
    mountDetailRouteMap,
    syncTheme,
    destroyAll,
    zoom,
    vehicleBlueprint
  };
})();
