/* The Legend of Zelda: Ocarina of Time (Nintendo Switch 2) — Interactive Map App (v3)
   Exact Switch 2 area maps, grouped Areas/Dungeons switcher, floor selector, hover/pinch polygon outlines,
   rich item/photo/step popups, Guides & full Walkthrough tab. */
(function () {
  const D = window.OOT_DATA;
  if (!D) return;
  const STORAGE_KEY = 'loz_oot_map_v1';
  const CATS = D.categories;
  const ICONS = D.icons;
  const MARKERS = D.markers;
  const ZONES = D.zones || [];
  const ZMAP = new Map(ZONES.map(z => [z.id, z]));
  const MMAP = new Map(MARKERS.map(m => [m.id, m]));
  const catMeta = id => CATS.find(c => c.id === id) || { id, label: 'Custom Pin', color: '#d4a72c', icon: 'star' };

  const $ = id => document.getElementById(id);
  const isPhone = () => window.innerWidth <= 820;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const normQ = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  // ===== PERSISTED STATE (preserves loz_oot_map_v1 progress & custom pins) =====
  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        tracked: Array.isArray(raw.tracked) ? raw.tracked : [],
        favorites: Array.isArray(raw.favorites) ? raw.favorites : [],
        customPins: Array.isArray(raw.customPins) ? raw.customPins : [],
        hideCompleted: !!raw.hideCompleted,
        guideDone: Array.isArray(raw.guideDone) ? raw.guideDone : []
      };
    } catch { return { tracked: [], favorites: [], customPins: [], hideCompleted: false, guideDone: [] }; }
  }
  const state = loadState();
  const saveState = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} };

  // Migrate any legacy custom pin zone IDs safely
  const ZONE_ALIAS = { 'hyrule-castle-market': 'market', 'sacred-forest-meadow': 'sacred-grove', 'haunted-wasteland': 'mirage-desert' };
  let migrated = false;
  state.customPins.forEach(p => {
    if (p.zone && ZONE_ALIAS[p.zone]) { p.zone = ZONE_ALIAS[p.zone]; migrated = true; }
    if (p.zone && !ZMAP.has(p.zone)) { p.zone = 'hyrule'; migrated = true; }
  });
  if (migrated) saveState();

  const activeLayers = new Set(CATS.map(c => c.id));
  let favoritesOnly = false;
  let trkStatus = 'all';
  let dropPinMode = false;
  let highlightIds = null;
  let editingPinId = null;
  let pendingCoords = null;
  let map, overlay = null;
  let curZone = 'hyrule';
  let curFloor = null;
  let curW = D.map.width, curH = D.map.height;
  let navStack = []; // [{ zone, floor, center }]
  let zoneLockUntil = 0;
  let programmatic = false;

  const markerMap = new Map();
  const customMarkerMap = new Map();
  const labelItems = [];

  // Reusable non-interactive hover/pinch polygon outline (zero DOM bloat, never blocks clicks!)
  let hoverPoly = null;
  let hoverTarget = null;
  let cursorTargetPx = null;
  let touchFocusPx = null;
  let pinching = false;

  const ll = (x, y) => L.latLng(curH - y, x);
  const px = latlng => [Math.round(latlng.lng), Math.round(curH - latlng.lat)];

  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // ===== PHOTO LIGHTBOX =====
  function openLightbox(src, caption) {
    if (!src) return;
    $('photoLightboxImg').src = src;
    $('photoLightboxCap').textContent = caption || 'Official Switch 2 screenshot (Nintendo / Zelda Wiki)';
    $('photoLightbox').classList.remove('hidden');
  }
  function closeLightbox() { $('photoLightbox').classList.add('hidden'); }

  // ===== CUSTOM TEARDROP NEEDLE PINS =====
  function pinSvg(color, inner, done, fav) {
    const fill = done ? '#525b70' : color;
    const stroke = fav ? '#ffe066' : '#ffffff';
    const check = done ? '<circle cx="24" cy="9" r="6" fill="#22c55e" stroke="#0b0d17" stroke-width="1.6"/><path d="M21.4 9.2l1.8 1.8 3.4-3.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' : '';
    return '<div class="pin-needle' + (done ? ' is-done' : '') + '">' +
      '<svg class="pin-drop" viewBox="0 0 32 42" width="32" height="42">' +
      '<path d="M16 1C8.3 1 2 7.3 2 15c0 9.8 12.2 24.4 13.2 25.6a1.1 1.1 0 0 0 1.6 0C17.8 39.4 30 24.8 30 15 30 7.3 23.7 1 16 1Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<circle cx="16" cy="14.5" r="8.8" fill="rgba(11,13,23,0.22)"/>' + check + '</svg>' +
      '<span class="pin-ico">' + inner + '</span></div>';
  }
  function makeIcon(color, iconKey, done, fav, pulse) {
    return L.divIcon({
      className: 'oot-pin-icon' + (pulse ? ' oot-pulse' : ''),
      html: pinSvg(color, ICONS[iconKey] || ICONS.star, done, fav),
      iconSize: [32, 42], iconAnchor: [16, 42], popupAnchor: [0, -38]
    });
  }

  // ===== GEOMETRY HELPERS FOR POLYGON HOVER & PINCH-ZOOM TARGETING =====
  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }
  function circlePoly(cx, cy, r, sides = 16) {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      pts.push([Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r)]);
    }
    return pts;
  }
  function distToPolyCenter(x, y, z) {
    const cx = z.back ? z.back[0] : 0, cy = z.back ? z.back[1] : 0;
    return Math.hypot(x - cx, y - cy);
  }

  function hitTargetAt(x, y, allowSnap) {
    if (curZone === 'hyrule') {
      // 1. Check Overworld Dungeon Entrances first (tight 50px radius)
      let bestDg = null, bestDgD = 54;
      for (const m of MARKERS) {
        if ((m.zone || 'hyrule') !== 'hyrule' || !m.openZone) continue;
        const d = Math.hypot(x - m.x, y - m.y);
        if (d < bestDgD) { bestDgD = d; bestDg = m; }
      }
      if (bestDg) {
        return { kind: 'dungeon', id: bestDg.openZone, name: bestDg.name, poly: circlePoly(bestDg.x, bestDg.y, 44), center: [bestDg.x, bestDg.y] };
      }
      // 2. Check specific area polygons (excluding hyrule-field first so Lon Lon / Castle Town win)
      for (const z of ZONES) {
        if (z.group !== 'area' || z.id === 'hyrule-field' || !z.poly) continue;
        if (pointInPoly(x, y, z.poly)) return { kind: 'area', id: z.id, name: z.name, poly: z.poly, center: z.back };
      }
      // 3. Check Hyrule Field itself — zooming over empty Hyrule Field never snaps to a random area!
      const hf = ZMAP.get('hyrule-field');
      if (hf && hf.poly && pointInPoly(x, y, hf.poly)) {
        return { kind: 'area', id: hf.id, name: hf.name, poly: hf.poly, center: hf.back };
      }
      // 4. Mobile pinch-zoom gentle snap (only outside Hyrule Field, within 72px)
      if (allowSnap) {
        let best = null, bestD = 72;
        for (const z of ZONES) {
          if (z.group !== 'area' || z.id === 'hyrule-field' || !z.poly) continue;
          const d = distToPolyCenter(x, y, z);
          if (d < bestD) { bestD = d; best = z; }
        }
        if (best) return { kind: 'area', id: best.id, name: best.name, poly: best.poly, center: best.back };
      }
      return null;
    }

    // Inside an Area Map: check dungeon entrance hotspots
    const ents = (D.areaEntrances && D.areaEntrances[curZone]) || [];
    for (const e of ents) {
      const r = e.r || 120;
      if (Math.hypot(x - e.x, y - e.y) <= (allowSnap ? r * 1.25 : r)) {
        return { kind: 'dungeon', id: e.target, name: e.name, poly: circlePoly(e.x, e.y, Math.round(r * 0.78)), center: [e.x, e.y] };
      }
    }
    return null;
  }

  function setHoverTarget(t) {
    const pill = $('hoverZonePill');
    if (!t) {
      hoverTarget = null;
      if (hoverPoly && map) { map.removeLayer(hoverPoly); hoverPoly = null; }
      if (pill) pill.classList.add('hidden');
      return;
    }
    const same = hoverTarget && hoverTarget.id === t.id && hoverTarget.kind === t.kind;
    hoverTarget = t;
    if (!same) {
      if (hoverPoly && map) map.removeLayer(hoverPoly);
      const latlngs = t.poly.map(([pxX, pxY]) => ll(pxX, pxY));
      hoverPoly = L.polygon(latlngs, {
        color: '#fff7dc',
        weight: 2.6,
        opacity: 0.92,
        fillColor: '#fff2c2',
        fillOpacity: 0.14,
        dashArray: t.kind === 'dungeon' ? '6 4' : null,
        interactive: false,
        pane: 'hoverOutlinePane'
      }).addTo(map);
    }
    if (pill) {
      const hint = t.kind === 'dungeon'
        ? (isPhone() ? 'Pinch in to enter dungeon' : 'Scroll in to enter dungeon')
        : (isPhone() ? 'Pinch in to open area' : 'Scroll in to open area');
      pill.innerHTML = '<span>' + esc(t.name) + '</span><small>' + hint + '</small>';
      pill.classList.remove('hidden');
    }
  }

  // ===== INIT MAP =====
  function initMap() {
    map = L.map('map', {
      crs: L.CRS.Simple,
      minZoom: -2.2,
      maxZoom: 2.4,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      wheelPxPerZoomLevel: 90,
      zoomControl: false,
      attributionControl: true,
      maxBoundsViscosity: 0.85
    });
    map.attributionControl.setPrefix(false);
    map.attributionControl.addAttribution('Official Switch 2 maps &amp; imagery: Nintendo / Zelda Wiki');
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const outlinePane = map.createPane('hoverOutlinePane');
    outlinePane.style.zIndex = '430';
    outlinePane.style.pointerEvents = 'none';

    const bounds = L.latLngBounds(ll(0, curH), ll(curW, 0));
    overlay = L.imageOverlay(D.map.url, bounds, { className: 'oot-map-image' }).addTo(map);
    map.setMaxBounds(bounds.pad(0.18));
    document.body.classList.add('is-overworld');
    resetView(true);

    // Desktop hover outlines + cursor zoom target
    map.on('mousemove', e => {
      const [x, y] = px(e.latlng);
      $('coordsValue').textContent = 'X: ' + Math.max(0, Math.min(curW, x)) + '  Y: ' + Math.max(0, Math.min(curH, y));
      if (!isPhone()) {
        cursorTargetPx = [x, y];
        setHoverTarget(hitTargetAt(x, y, false));
      }
    });
    map.on('mouseout', () => {
      if (!isPhone()) setHoverTarget(null);
    });

    // Capture mouse wheel cursor position so scrolling in opens the area under the cursor, NOT map center
    const mapEl = $('map');
    mapEl.addEventListener('wheel', e => {
      if (isPhone()) return;
      const rect = mapEl.getBoundingClientRect();
      const pt = L.point(e.clientX - rect.left, e.clientY - rect.top);
      cursorTargetPx = px(map.containerPointToLatLng(pt));
      setHoverTarget(hitTargetAt(cursorTargetPx[0], cursorTargetPx[1], false));
    }, { passive: true });

    // iPhone / Touch pinch-zoom: track midpoint between fingers & show outline BEFORE entering
    mapEl.addEventListener('touchstart', e => {
      if (e.touches.length === 2) {
        pinching = true;
        const rect = mapEl.getBoundingClientRect();
        const mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
        const my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
        touchFocusPx = px(map.containerPointToLatLng(L.point(mx, my)));
        setHoverTarget(hitTargetAt(touchFocusPx[0], touchFocusPx[1], true));
      }
    }, { passive: true });

    mapEl.addEventListener('touchmove', e => {
      if (e.touches.length === 2) {
        pinching = true;
        const rect = mapEl.getBoundingClientRect();
        const mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
        const my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
        touchFocusPx = px(map.containerPointToLatLng(L.point(mx, my)));
        setHoverTarget(hitTargetAt(touchFocusPx[0], touchFocusPx[1], true));
      }
    }, { passive: true });

    mapEl.addEventListener('touchend', e => {
      if (e.touches.length < 2) pinching = false;
    }, { passive: true });

    map.on('click', e => {
      if (dropPinMode) {
        const [x, y] = px(e.latlng);
        exitDropPinMode();
        openPinModal(null, [x, y]);
        return;
      }
      if (isPhone() && !$('sidebar').classList.contains('collapsed')) {
        setSidebarCollapsed(true);
      }
    });

    map.on('contextmenu', e => {
      const [x, y] = px(e.latlng);
      openPinModal(null, [x, y]);
    });

    map.on('zoomend moveend', updateLabels);
    map.on('zoomend', onZoomMaybeSwitch);
    renderLabels();
    renderMarkers();
    renderCustomPins();
    setTimeout(updateLabels, 80);
  }

  function resetView(instant) {
    const bounds = L.latLngBounds(ll(0, curH), ll(curW, 0));
    const z = map.getBoundsZoom(bounds, false);
    const minZ = Math.max(-2.5, z - 0.5);
    map.setMinZoom(minZ);
    const startZ = (isPhone() && curZone === 'hyrule') ? Math.min(0.6, z + 1.35)
      : (isPhone() && curZone !== 'hyrule') ? Math.min(0.5, z + 0.55)
      : z;
    programmatic = true;
    map.setView(bounds.getCenter(), startZ, { animate: !instant });
    setTimeout(() => { programmatic = false; }, 350);
  }

  function flyTo(x, y, zoom) {
    const z = zoom == null ? Math.max(map.getZoom(), 0) : zoom;
    programmatic = true;
    map.flyTo(ll(x, y), z, { duration: 0.55 });
    setTimeout(() => { programmatic = false; }, 750);
  }

  // ===== LABELS (Overworld only — strict real coordinates, never clamped into view) =====
  function renderLabels() {
    const pane = map.createPane('placeLabelsPane');
    pane.style.zIndex = '450';
    pane.style.pointerEvents = 'none';
    D.regions.forEach(p => {
      const icon = L.divIcon({ className: 'place-label-wrap', html: '<span class="place-label kind-' + p.kind + ' tier' + p.tier + '">' + esc(p.name) + '</span>', iconSize: [0, 0], iconAnchor: [0, 0] });
      const mk = L.marker(ll(p.x, p.y), { icon, interactive: false, keyboard: false, pane: 'placeLabelsPane' }).addTo(map);
      labelItems.push({ p, mk });
    });
  }
  function updateLabels() {
    if (!map || !labelItems.length) return;
    if (curZone !== 'hyrule') {
      labelItems.forEach(it => { const el = it.mk.getElement(); const span = el && el.querySelector('.place-label'); if (span) { span.style.opacity = 0; span.style.visibility = 'hidden'; } });
      return;
    }
    const z = map.getZoom();
    const phone = isPhone();
    const kept = [];
    const order = labelItems.slice().sort((a, b) => a.p.tier - b.p.tier);
    order.forEach(it => {
      const el = it.mk.getElement();
      const span = el && el.querySelector('.place-label');
      if (!span) return;
      let op = 1;
      if (it.p.tier === 1) op = z <= -0.5 ? 1 : z <= 0.25 ? 0.6 : 0;
      else if (it.p.tier === 2) op = z < -2.4 ? 0 : z <= 0.5 ? 1 : z <= 1 ? 0.55 : 0;
      else op = z < -1.25 ? 0 : 1;
      span.style.opacity = op;
      span.style.visibility = op <= 0.02 ? 'hidden' : 'visible';
      span.style.setProperty('--lbl-scale', String(phone ? 0.88 : 1));
      span.style.setProperty('--lbl-nudge', '0px');
      span.classList.remove('lbl-collide');
      if (op <= 0.02) return;
      const r = span.getBoundingClientRect();
      const mr = $('map').getBoundingClientRect();
      if (r.right < mr.left || r.left > mr.right || r.bottom < mr.top || r.top > mr.bottom) return;
      const hit = kept.some(k => !(r.right + 2 < k.left || r.left - 2 > k.right || r.bottom + 2 < k.top || r.top - 2 > k.bottom));
      if (hit) { span.classList.add('lbl-collide'); return; }
      kept.push(r);
    });
  }

  // ===== MARKERS =====
  function renderMarkers() {
    const zObj = ZMAP.get(curZone);
    const isDungeon = zObj && zObj.group === 'dungeon';
    const floorObj = isDungeon ? (zObj.floors || []).find(f => f.id === curFloor) : null;
    const hasLeafletMap = !isDungeon || (floorObj && floorObj.mapUrl);

    MARKERS.forEach(m => {
      const meta = catMeta(m.cat);
      const isTrk = state.tracked.includes(m.id);
      const isFav = state.favorites.includes(m.id);
      const hi = highlightIds ? highlightIds.includes(m.id) : false;
      const inZone = (m.zone || 'hyrule') === curZone && (!isDungeon || !m.floor || m.floor === curFloor);
      const show = hasLeafletMap && inZone && (hi || (activeLayers.has(m.cat) && (!favoritesOnly || isFav) && !(isTrk && state.hideCompleted)));
      let mk = markerMap.get(m.id);
      if (show) {
        if (!mk) {
          mk = L.marker(ll(m.x, m.y), { icon: makeIcon(meta.color, meta.icon, isTrk, isFav, hi) });
          mk.bindTooltip('<div style="font-weight:700">' + esc(m.name) + '</div><div style="font-size:10.5px;color:#98a2bf">' + esc(meta.label) + ' · ' + esc(m.area) + '</div>', { direction: 'top', offset: [0, -44] });
          mk.on('click', () => openDetail(m.id));
          markerMap.set(m.id, mk);
        } else {
          mk.setLatLng(ll(m.x, m.y));
          mk.setIcon(makeIcon(meta.color, meta.icon, isTrk, isFav, hi));
        }
        if (!map.hasLayer(mk)) mk.addTo(map);
      } else if (mk && map.hasLayer(mk)) {
        map.removeLayer(mk);
      }
    });
  }

  function renderCustomPins() {
    customMarkerMap.forEach(mk => { if (map.hasLayer(mk)) map.removeLayer(mk); });
    customMarkerMap.clear();
    if (!activeLayers.has('custom')) return;
    const zObj = ZMAP.get(curZone);
    if (zObj && zObj.group === 'dungeon') {
      const fl = (zObj.floors || []).find(f => f.id === curFloor);
      if (!fl || !fl.mapUrl) return;
    }
    state.customPins.forEach(p => {
      if ((p.zone || 'hyrule') !== curZone) return;
      const isFav = state.favorites.includes('pin:' + p.id);
      if (favoritesOnly && !isFav) return;
      const mk = L.marker(ll(p.x, p.y), { icon: makeIcon(p.color || '#d4a72c', p.icon || 'star', false, isFav, false) }).addTo(map);
      mk.bindTooltip('<div style="font-weight:700">' + esc(p.name) + '</div><div style="font-size:10.5px;color:#98a2bf">Custom Pin · X:' + p.x + ' Y:' + p.y + '</div>', { direction: 'top', offset: [0, -44] });
      mk.on('click', () => openCustomPinDetail(p.id));
      customMarkerMap.set(p.id, mk);
    });
  }

  // ===== ZONE / DUNGEON / FLOOR SWITCHING =====
  function zoneName(id) { const z = ZMAP.get(id); return z ? z.short : 'Hyrule'; }
  function lockZones() { zoneLockUntil = Date.now() + 900; }
  function zonesLocked() { return Date.now() < zoneLockUntil || programmatic; }

  function renderFloorBar(z) {
    const bar = $('floorBar');
    if (!bar) return;
    if (!z || z.group !== 'dungeon' || !z.floors || !z.floors.length) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    bar.innerHTML = '<div class="floor-bar-title">Floor</div>' + z.floors.map(f =>
      '<button type="button" class="floor-btn' + (f.id === curFloor ? ' active' : '') + '" data-floor="' + f.id + '">' + esc(f.label) + '</button>'
    ).join('');
    bar.classList.remove('hidden');
  }

  function renderDungeonFloorView(z, fl) {
    const view = $('dungeonFloorView');
    if (!view) return;
    if (!z || z.group !== 'dungeon' || (fl && fl.mapUrl)) {
      view.classList.add('hidden');
      view.innerHTML = '';
      return;
    }
    const items = MARKERS.filter(m => m.zone === z.id && (!m.floor || m.floor === fl.id));
    const allDungeonItems = MARKERS.filter(m => m.zone === z.id);
    const list = items.length ? items : allDungeonItems;
    const photoSrc = fl.photo ? D.photoImg(fl.photo) : '';
    view.innerHTML = '<div class="dfv-inner">' +
      '<div class="dfv-hero">' +
        (photoSrc ? '<img src="' + esc(photoSrc) + '" alt="' + esc(z.name + ' ' + fl.label) + '" loading="lazy" data-lightbox="' + esc(photoSrc) + '" data-cap="' + esc(z.name + ' — ' + fl.label + ' (Switch 2)') + '" />' : '') +
        '<div class="dfv-hero-overlay">' +
          '<h2 class="dfv-title">' + esc(z.name) + ' · ' + esc(fl.label) + '</h2>' +
          '<p class="dfv-sub">' + esc(fl.desc || '') + (z.boss ? ' · Boss: ' + esc(z.boss) : '') + (z.item ? ' · Key Item: ' + esc(z.item) : '') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="dfv-notice"><strong>Exact Switch 2 floor map gap:</strong> An official Switch 2 in-game floor map image for <strong>' + esc(z.short) + ' (' + esc(fl.label) + ')</strong> is not yet publicly available on Zelda Wiki (only Deku Tree 1F is currently uploaded). Showing verified Switch 2 floor collectibles, screenshots, and remake notes instead of inventing a diagram or reusing N64/3DS maps.</div>' +
      (z.remakeNote ? '<div class="dfv-remake"><strong>Switch 2 Remake Notes:</strong> ' + esc(z.remakeNote) + '</div>' : '') +
      '<div class="oot-steps-title">' + (items.length ? esc(fl.label) + ' Collectibles &amp; Key Items' : 'Dungeon Collectibles &amp; Key Items') + ' (' + list.length + ')</div>' +
      '<div class="dfv-cards">' + list.map(m => {
        const meta = catMeta(m.cat);
        const done = state.tracked.includes(m.id);
        const ico = m.itemImg ? '<img src="' + esc(D.itemImg(m.itemImg)) + '" alt="" loading="lazy" />' : '<span class="layer-dot" style="background:' + meta.color + '">' + ICONS[meta.icon] + '</span>';
        return '<div class="dfv-card' + (done ? ' is-done' : '') + '" data-open-marker="' + m.id + '">' +
          '<div class="dfv-card-ico">' + ico + '</div>' +
          '<div class="dfv-card-body"><div class="dfv-card-name">' + esc(m.name) + '</div><div class="dfv-card-meta">' + esc(meta.label) + (m.floor ? ' · ' + esc(m.floor) : '') + (m.req ? ' · ' + esc(m.req) : '') + '</div></div>' +
          '<input type="checkbox" class="oot-chk" data-trk="' + m.id + '"' + (done ? ' checked' : '') + ' title="Mark Found" />' +
        '</div>';
      }).join('') + '</div>' +
      '<div class="oot-credit-line" style="margin-top:14px">Official Switch 2 screenshots &amp; item icons: Nintendo / Zelda Wiki</div>' +
    '</div>';
    view.classList.remove('hidden');
  }

  function updateZoneUi() {
    const z = ZMAP.get(curZone);
    const btn = $('zoneSwitchBtn');
    if (btn) btn.querySelector('.zone-switch-name').textContent = z ? z.pill : 'Hyrule';
    const back = $('hyruleBackBtn');
    if (back) {
      back.classList.toggle('hidden', curZone === 'hyrule');
      const prev = navStack.length ? ZMAP.get(navStack[navStack.length - 1].zone) : null;
      const prevName = prev ? prev.short : 'Hyrule';
      const full = back.querySelector('.zone-back-full');
      const sh = back.querySelector('.zone-back-short');
      if (full) full.textContent = '← ' + prevName;
      if (sh) sh.textContent = '← ' + (prev && prev.id !== 'hyrule' ? prev.pill : 'Hyrule');
    }
    const menu = $('zoneMenu');
    if (menu) {
      menu.querySelectorAll('[data-zone]').forEach(el => el.classList.toggle('active', el.dataset.zone === curZone));
    }
    document.body.classList.toggle('is-overworld', curZone === 'hyrule');
  }

  function switchFloor(floorId) {
    const z = ZMAP.get(curZone);
    if (!z || z.group !== 'dungeon') return;
    const fl = (z.floors || []).find(f => f.id === floorId) || (z.floors && z.floors[0]);
    if (!fl) return;
    curFloor = fl.id;
    renderFloorBar(z);
    if (fl.mapUrl) {
      curW = fl.width || 558;
      curH = fl.height || 557;
      if (overlay) map.removeLayer(overlay);
      const bounds = L.latLngBounds(ll(0, curH), ll(curW, 0));
      overlay = L.imageOverlay(fl.mapUrl, bounds, { className: 'oot-map-image' }).addTo(map);
      map.setMaxBounds(bounds.pad(0.25));
      resetView(true);
    }
    renderDungeonFloorView(z, fl);
    renderMarkers();
    renderCustomPins();
  }

  function switchZone(id, opts = {}) {
    const z = ZMAP.get(id);
    if (!z) return;
    if (id === curZone && (!opts.floor || opts.floor === curFloor)) return;

    // Manage navigation stack so Back / zoom-out returns to previous map cleanly
    if (opts.popBack) {
      // caller already popped navStack
    } else if (id === 'hyrule') {
      navStack = [];
    } else if (opts.pushNav !== false && curZone !== id) {
      navStack.push({ zone: curZone, floor: curFloor });
      if (navStack.length > 6) navStack.shift();
    }

    lockZones();
    setHoverTarget(null);
    cursorTargetPx = null;
    touchFocusPx = null;
    const prevZone = curZone;
    curZone = id;
    curFloor = z.group === 'dungeon' ? (opts.floor || z.defaultFloor || (z.floors && z.floors[0].id)) : null;

    markerMap.forEach(mk => { if (map.hasLayer(mk)) map.removeLayer(mk); });
    customMarkerMap.forEach(mk => { if (map.hasLayer(mk)) map.removeLayer(mk); });

    if (z.group === 'dungeon') {
      const fl = (z.floors || []).find(f => f.id === curFloor) || z.floors[0];
      curFloor = fl.id;
      if (fl.mapUrl) {
        curW = fl.width || 558;
        curH = fl.height || 557;
        if (overlay) map.removeLayer(overlay);
        const bounds = L.latLngBounds(ll(0, curH), ll(curW, 0));
        overlay = L.imageOverlay(fl.mapUrl, bounds, { className: 'oot-map-image' }).addTo(map);
        map.setMaxBounds(bounds.pad(0.25));
        resetView(true);
      }
      renderFloorBar(z);
      renderDungeonFloorView(z, fl);
    } else {
      curW = z.width;
      curH = z.height;
      renderFloorBar(null);
      renderDungeonFloorView(null, null);
      if (overlay) map.removeLayer(overlay);
      const bounds = L.latLngBounds(ll(0, curH), ll(curW, 0));
      overlay = L.imageOverlay(z.url, bounds, { className: 'oot-map-image' }).addTo(map);
      map.setMaxBounds(bounds.pad(0.18));

      if (id === 'hyrule' && opts.fromZone) {
        const from = ZMAP.get(opts.fromZone);
        const fitZ = map.getBoundsZoom(bounds, false);
        map.setMinZoom(Math.max(-2.5, fitZ - 0.5));
        const backZ = isPhone() ? Math.min(0.1, fitZ + 0.9) : Math.min(-0.25, fitZ + 0.3);
        programmatic = true;
        map.setView(from && from.back ? ll(from.back[0], from.back[1]) : bounds.getCenter(), backZ, { animate: false });
        setTimeout(() => { programmatic = false; }, 350);
      } else {
        resetView(true);
      }
    }

    renderMarkers();
    renderCustomPins();
    updateLabels();
    updateZoneUi();
    if (!opts.silent) {
      if (id === 'hyrule') toast('Returned to Hyrule Overworld');
      else if (z.group === 'dungeon') toast('Entered ' + z.name + ' (' + curFloor + ') — tap Back to exit');
      else toast('Entered ' + z.name + ' — zoom out or tap Back to return');
    }
  }

  function goBack() {
    if (curZone === 'hyrule') return;
    const fromZone = curZone;
    const prev = navStack.pop();
    if (prev && ZMAP.has(prev.zone) && prev.zone !== curZone) {
      switchZone(prev.zone, { popBack: true, fromZone, floor: prev.floor });
    } else {
      switchZone('hyrule', { popBack: true, fromZone });
    }
  }

  function onZoomMaybeSwitch() {
    if (zonesLocked()) return;
    const z = map.getZoom();
    const bounds = L.latLngBounds(ll(0, curH), ll(curW, 0));
    const fitZ = map.getBoundsZoom(bounds, false);

    // 1. On Hyrule Overworld: zoom in over hovered/pinched target (or center if + button)
    if (curZone === 'hyrule') {
      const midThresh = fitZ + (isPhone() ? 1.45 : 0.75);
      const enterThresh = fitZ + (isPhone() ? 1.85 : 1.15);
      const focus = isPhone() ? (touchFocusPx || px(map.getCenter())) : (cursorTargetPx || px(map.getCenter()));
      const hit = hitTargetAt(focus[0], focus[1], isPhone());
      if (z >= enterThresh && hit) {
        switchZone(hit.id);
        return;
      }
      // Mid-zoom on phone: show outline & name pill before entering!
      if (isPhone()) {
        if (z >= midThresh && hit) setHoverTarget(hit);
        else if (!pinching) setHoverTarget(null);
      }
      return;
    }

    // 2. Inside an Area Map: zoom in on a Dungeon Entrance -> open Dungeon; zoom out -> return to previous map
    const zObj = ZMAP.get(curZone);
    if (zObj && zObj.group === 'area') {
      const enterDgThresh = fitZ + (isPhone() ? 1.55 : 1.15);
      const focus = isPhone() ? (touchFocusPx || px(map.getCenter())) : (cursorTargetPx || px(map.getCenter()));
      const hit = hitTargetAt(focus[0], focus[1], isPhone());
      if (z >= enterDgThresh && hit && hit.kind === 'dungeon') {
        switchZone(hit.id);
        return;
      }
      if (z <= fitZ - 0.25) {
        goBack();
        return;
      }
    }

    // 3. Inside a Dungeon (with Leaflet floor map): zoom out -> return to previous map
    if (zObj && zObj.group === 'dungeon' && z <= fitZ - 0.25) {
      goBack();
    }
  }

  function buildZoneSwitcher() {
    const host = document.querySelector('.map-hud-top');
    if (!host || $('zoneSwitch')) return;
    const wrap = document.createElement('div');
    wrap.id = 'zoneSwitch';
    wrap.className = 'zone-switch';
    wrap.innerHTML =
      '<button type="button" id="hyruleBackBtn" class="hud-btn zone-back hidden" title="Return to previous map"><span class="zone-back-full">← Hyrule</span><span class="zone-back-short">← Hyrule</span></button>' +
      '<button type="button" id="zoneSwitchBtn" class="hud-btn zone-switch-btn" aria-haspopup="true" aria-expanded="false" title="Switch area or dungeon map"><span class="zone-switch-name">Hyrule</span><span aria-hidden="true">▾</span></button>' +
      '<div id="zoneMenu" class="zone-menu hidden" role="menu"></div>';
    host.insertBefore(wrap, host.firstChild);

    const ow = ZONES.filter(z => z.group === 'overworld');
    const areas = ZONES.filter(z => z.group === 'area');
    const dungeons = ZONES.filter(z => z.group === 'dungeon');
    const row = z => '<button type="button" role="menuitem" data-zone="' + z.id + '" class="zone-menu-item' + (z.id === 'hyrule' ? ' active' : '') + '"><span>' + esc(z.short) + '</span>' +
      (z.group === 'dungeon' ? '<span class="zone-tag">' + (z.floors ? z.floors.length + 'F' : 'Dungeon') + '</span>' : '') + '</button>';

    $('zoneMenu').innerHTML =
      '<div class="zone-menu-sec">Overworld</div>' + ow.map(row).join('') +
      '<div class="zone-menu-sec">Hyrule Areas (' + areas.length + ' Switch 2 Maps)</div>' + areas.map(row).join('') +
      '<div class="zone-menu-sec">Dungeons &amp; Mini-Dungeons (' + dungeons.length + ')</div>' + dungeons.map(row).join('');

    $('zoneSwitchBtn').onclick = e => {
      e.stopPropagation();
      const open = $('zoneMenu').classList.toggle('hidden') === false;
      $('zoneSwitchBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    $('hyruleBackBtn').onclick = () => {
      $('zoneMenu').classList.add('hidden');
      goBack();
    };
    $('zoneMenu').onclick = e => {
      const b = e.target.closest('[data-zone]');
      if (!b) return;
      $('zoneMenu').classList.add('hidden');
      $('zoneSwitchBtn').setAttribute('aria-expanded', 'false');
      switchZone(b.dataset.zone);
    };
    document.addEventListener('click', e => {
      if (!e.target.closest('#zoneSwitch')) $('zoneMenu').classList.add('hidden');
    });
  }

  // ===== HIGHLIGHT & JUMP =====
  function highlight(ids, label) {
    highlightIds = ids;
    $('highlightBannerText').textContent = label + ' (' + ids.length + ' location' + (ids.length > 1 ? 's' : '') + ')';
    $('highlightBanner').classList.remove('hidden');
    renderMarkers();
  }
  function clearHighlight() {
    highlightIds = null;
    $('highlightBanner').classList.add('hidden');
    renderMarkers();
  }
  function jumpToMarker(id) {
    // Allow jumping directly to a zone ID too (e.g. from Biggoron / Mask steps)
    if (ZMAP.has(id) && !MMAP.has(id)) {
      switchZone(id);
      if (isPhone()) setSidebarCollapsed(true);
      return;
    }
    const m = MMAP.get(id);
    if (!m) return;
    const z = m.zone || 'hyrule';
    if (z !== curZone || (m.floor && m.floor !== curFloor)) {
      switchZone(z, { silent: true, floor: m.floor });
    }
    highlight([m.id], m.name);
    openDetail(m.id, true);
    const zObj = ZMAP.get(z);
    if (zObj && zObj.group !== 'dungeon') {
      flyTo(m.x, m.y, z === 'hyrule' ? 0.25 : 0.2);
    } else if (zObj && zObj.group === 'dungeon' && m.x && m.y) {
      const fl = (zObj.floors || []).find(f => f.id === curFloor);
      if (fl && fl.mapUrl) flyTo(m.x, m.y, 0.5);
    }
    if (isPhone()) setSidebarCollapsed(false);
  }

  // ===== SIDE PANEL: LAYERS + DIRECTORY =====
  function renderLayerList() {
    const counts = {};
    MARKERS.forEach(m => { counts[m.cat] = (counts[m.cat] || 0) + 1; });
    counts.custom = state.customPins.length;
    $('layerList').innerHTML = CATS.map(c =>
      '<div class="layer-row' + (activeLayers.has(c.id) ? ' active' : '') + '" data-cat="' + c.id + '">' +
      '<input type="checkbox" ' + (activeLayers.has(c.id) ? 'checked' : '') + ' />' +
      '<span class="layer-dot" style="background:' + c.color + '">' + ICONS[c.icon] + '</span>' +
      '<span class="layer-name">' + esc(c.label) + '</span><span class="layer-cnt">' + (counts[c.id] || 0) + '</span></div>'
    ).join('');
    $('favCountPill').textContent = state.favorites.length;
  }

  function rowHtml(m) {
    const meta = catMeta(m.cat);
    const done = state.tracked.includes(m.id);
    const fav = state.favorites.includes(m.id);
    const zLbl = zoneName(m.zone || 'hyrule');
    const left = m.itemImg
      ? '<span class="layer-dot" style="background:rgba(224,184,76,0.16);padding:2px"><img src="' + esc(D.itemImg(m.itemImg)) + '" alt="" width="18" height="18" loading="lazy" style="object-fit:contain" /></span>'
      : '<span class="layer-dot" style="background:' + meta.color + '">' + ICONS[meta.icon] + '</span>';
    return '<div class="item-card oot-row' + (done ? ' is-tracked' : '') + '" data-id="' + m.id + '">' +
      left +
      '<div class="item-info"><div class="item-title">' + esc(m.name) + '</div><div class="oot-sub">' + esc(meta.label) + ' · ' + esc(zLbl) + (m.floor ? ' (' + esc(m.floor) + ')' : '') + '</div></div>' +
      '<div class="oot-row-actions">' +
      '<button type="button" class="oot-fav-btn' + (fav ? ' active' : '') + '" data-fav="' + m.id + '" title="Favorite">★</button>' +
      '<input type="checkbox" class="oot-chk" data-trk="' + m.id + '"' + (done ? ' checked' : '') + ' title="Mark Found" />' +
      '</div></div>';
  }

  function renderDirectory() {
    const q = normQ($('dirSearch').value);
    const list = MARKERS.filter(m => activeLayers.has(m.cat) && (!q || normQ(m.name + ' ' + m.area + ' ' + zoneName(m.zone || 'hyrule') + ' ' + catMeta(m.cat).label).includes(q)));
    $('directoryList').innerHTML = list.length ? list.slice(0, 120).map(rowHtml).join('') : '<div class="empty-msg">No matching locations.</div>';
  }

  // ===== RICH DETAIL DRAWER (GTA 6 STYLE: ITEM ICON, PHOTO, ERA/REQ, STEPS, OPEN MAP) =====
  function openDetail(id, skipFly) {
    const m = MMAP.get(id);
    if (!m) return;
    const meta = catMeta(m.cat);
    const done = state.tracked.includes(m.id);
    const fav = state.favorites.includes(m.id);
    const itemSrc = m.itemImg ? D.itemImg(m.itemImg) : '';
    const photoSrc = m.photo ? D.photoImg(m.photo) : '';

    const pills = [
      m.era ? '<span class="oot-meta-pill era">' + esc(m.era) + '</span>' : '',
      m.floor ? '<span class="oot-meta-pill floor">Floor ' + esc(m.floor) + '</span>' : '',
      m.time ? '<span class="oot-meta-pill">' + esc(m.time) + '</span>' : '',
      m.req ? '<span class="oot-meta-pill">Needs: ' + esc(m.req) + '</span>' : ''
    ].filter(Boolean).join('');

    const stepsHtml = (m.steps && m.steps.length)
      ? '<div class="oot-steps-title">How to Get It</div><ol class="oot-steps-list">' + m.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>'
      : '';

    const openMapBtn = m.openZone
      ? '<button type="button" class="btn-primary oot-open-map-btn" data-open-zone="' + esc(m.openZone) + '">🗺️ Open ' + esc(zoneName(m.openZone)) + ' Map</button>'
      : '';

    $('drawerContent').innerHTML =
      '<div class="oot-detail-head">' +
        (itemSrc ? '<div class="oot-item-badge"><img src="' + esc(itemSrc) + '" alt="' + esc(m.name) + '" /></div>' : '<div class="layer-dot big" style="background:' + meta.color + '">' + ICONS[meta.icon] + '</div>') +
        '<div><h2>' + esc(m.name) + '</h2><div class="oot-sub">' + esc(meta.label) + ' · ' + esc(m.area) + '</div></div>' +
      '</div>' +
      (pills ? '<div class="oot-meta-pills">' + pills + '</div>' : '') +
      (photoSrc ? '<figure class="oot-detail-photo" data-lightbox="' + esc(photoSrc) + '" data-cap="' + esc(m.name + ' — Switch 2') + '"><img src="' + esc(photoSrc) + '" alt="' + esc(m.name) + '" loading="lazy" /><span class="oot-detail-photo-cap">Tap to zoom</span></figure>' : '') +
      '<p class="oot-detail-desc">' + esc(m.desc) + '</p>' +
      stepsHtml +
      '<div class="oot-detail-actions">' +
        openMapBtn +
        '<button type="button" class="btn-primary" data-detail-trk="' + m.id + '">' + (done ? '✓ Completed' : 'Mark Completed') + '</button>' +
        '<button type="button" class="btn-secondary" data-detail-fav="' + m.id + '">' + (fav ? '★ Favorited' : '☆ Favorite') + '</button>' +
      '</div>' +
      '<div class="oot-coords-line">Map: ' + esc(zoneName(m.zone || 'hyrule')) + (m.x ? ' · X: ' + m.x + ' · Y: ' + m.y : '') + '</div>' +
      '<div class="oot-credit-line">Official Switch 2 icons &amp; screenshots: Nintendo / Zelda Wiki</div>';

    $('detailDrawer').classList.remove('hidden');
    if (isPhone()) setSidebarCollapsed(false);
    if (!skipFly && (m.zone || 'hyrule') === curZone && m.x && m.y) flyTo(m.x, m.y, 0.25);
  }

  function openCustomPinDetail(pid) {
    const p = state.customPins.find(x => x.id === pid);
    if (!p) return;
    const fav = state.favorites.includes('pin:' + p.id);
    $('drawerContent').innerHTML =
      '<div class="oot-detail-head"><div class="layer-dot big" style="background:' + esc(p.color) + '">' + (ICONS[p.icon] || ICONS.star) + '</div><div><h2>' + esc(p.name) + '</h2><div class="oot-sub">Custom Pin · ' + esc(zoneName(p.zone || 'hyrule')) + '</div></div></div>' +
      '<p class="oot-detail-desc">' + esc(p.notes || 'No notes yet.') + '</p>' +
      '<div class="oot-detail-actions">' +
      '<button type="button" class="btn-primary" data-edit-pin="' + p.id + '">Edit Pin</button>' +
      '<button type="button" class="btn-secondary" data-detail-fav="pin:' + p.id + '">' + (fav ? '★ Favorited' : '☆ Favorite') + '</button>' +
      '<button type="button" class="btn-secondary" data-del-pin="' + p.id + '">Delete</button>' +
      '</div>' +
      '<div class="oot-coords-line">Coordinates: X: ' + p.x + ' · Y: ' + p.y + '</div>';
    $('detailDrawer').classList.remove('hidden');
    if (isPhone()) setSidebarCollapsed(false);
    flyTo(p.x, p.y, 0.25);
  }
  const closeDrawer = () => $('detailDrawer').classList.add('hidden');

  // ===== CUSTOM PINS =====
  const PIN_CHOICES = [['star','Star'],['triforce','Triforce'],['heart','Heart'],['skull','Skulltula'],['sword','Item'],['temple','Dungeon'],['fairy','Fairy'],['ocarina','Song'],['chest','Chest'],['bean','Bean']];
  function renderPinIconGrid(sel) {
    const selColor = (document.querySelector('#pinColorSwatches .cswatch.active') || {}).dataset?.color || '#d4a72c';
    $('pinIconGrid').innerHTML = PIN_CHOICES.map(([k, label]) => '<button type="button" class="pin-icon-choice' + (k === sel ? ' active' : '') + '" data-pin-icon="' + k + '" title="' + label + '"><span class="oot-choice-ico" style="background:' + selColor + '">' + ICONS[k] + '</span><span>' + label + '</span></button>').join('');
  }
  function openPinModal(pin, coords) {
    editingPinId = pin ? pin.id : null;
    pendingCoords = pin ? [pin.x, pin.y] : coords;
    $('pinModalTitle').textContent = pin ? 'Edit Custom Pin' : 'Save Custom Pin';
    $('pinCoordsPreview').textContent = 'Map: ' + zoneName(curZone) + ' · X: ' + pendingCoords[0] + ' · Y: ' + pendingCoords[1];
    $('pinNameInput').value = pin ? pin.name : '';
    $('pinNotesInput').value = pin ? (pin.notes || '') : '';
    const color = pin ? pin.color : '#d4a72c';
    document.querySelectorAll('#pinColorSwatches .cswatch').forEach(b => b.classList.toggle('active', b.dataset.color === color));
    renderPinIconGrid(pin ? pin.icon : 'star');
    $('pinModal').classList.remove('hidden');
    setTimeout(() => $('pinNameInput').focus(), 40);
  }
  function closePinModal() { $('pinModal').classList.add('hidden'); editingPinId = null; }
  function renderCustomPinsList() {
    $('pinsBadge').textContent = state.customPins.length;
    const q = normQ($('pinSearch').value);
    const list = state.customPins.filter(p => !q || normQ(p.name + ' ' + (p.notes || '') + ' ' + zoneName(p.zone || 'hyrule')).includes(q));
    $('customPinsList').innerHTML = list.length ? list.map(p =>
      '<div class="item-card oot-row" data-cpin="' + p.id + '"><span class="layer-dot" style="background:' + esc(p.color) + '">' + (ICONS[p.icon] || ICONS.star) + '</span>' +
      '<div class="item-info"><div class="item-title">' + esc(p.name) + '</div><div class="oot-sub">' + esc(zoneName(p.zone || 'hyrule')) + ' · X:' + p.x + ' Y:' + p.y + '</div></div></div>'
    ).join('') : '<div class="empty-msg">No custom pins yet. Click "+ Drop New Pin" or right-click the map.</div>';
  }
  function enterDropPinMode() { dropPinMode = true; $('dropPinBanner').classList.remove('hidden'); $('dropPinHudBtn').classList.add('active'); if (isPhone()) setSidebarCollapsed(true); }
  function exitDropPinMode() { dropPinMode = false; $('dropPinBanner').classList.add('hidden'); $('dropPinHudBtn').classList.remove('active'); }

  // ===== STEP-LIST RENDERER (shared by Guides & Walkthrough) =====
  function stepLiHtml(groupId, idx, st) {
    const key = groupId + '|' + idx;
    const done = state.guideDone.includes(key);
    const ids = st.ids || [];
    const btn = ids.length === 1
      ? '<button type="button" class="oot-step-jump" data-jump="' + ids[0] + '">📍 ' + esc(MMAP.has(ids[0]) ? zoneName(MMAP.get(ids[0]).zone || 'hyrule') : zoneName(ids[0])) + '</button>'
      : ids.length > 1
        ? '<button type="button" class="oot-step-jump" data-pick="' + ids.join(',') + '" data-pick-title="' + esc(st.text.slice(0, 60)) + '">📍 ' + ids.length + ' spots</button>'
        : '';
    return '<li class="' + (done ? 'guide-step-done' : '') + '"><label class="guide-check"><input type="checkbox" data-gstep="' + key + '"' + (done ? ' checked' : '') + ' /></label><span>' + esc(st.text) + '</span>' + btn + '</li>';
  }

  // ===== GUIDES TAB =====
  function renderGuides() {
    const q = normQ($('guideSearch') ? $('guideSearch').value : '');
    const groups = D.guideGroups || [];
    let firstOpen = true;
    const html = groups.map(gr => {
      const cards = gr.guides.map(g => {
        const matched = g.steps.map((st, i) => ({ st, i })).filter(({ st }) => !q || normQ(g.title + ' ' + gr.title + ' ' + st.text).includes(q));
        if (!matched.length) return '';
        const doneCount = g.steps.filter((_, i) => state.guideDone.includes(g.id + '|' + i)).length;
        const open = q ? true : firstOpen;
        firstOpen = false;
        const ico = g.icon ? '<img class="oot-guide-ico" src="' + esc(D.itemImg(g.icon)) + '" alt="" loading="lazy" />' : '';
        return '<div class="oot-guide">' +
          '<div class="oot-guide-head" data-gtoggle style="border-left-color:' + g.color + '">' + ico + '<span>' + esc(g.title) + '</span><span class="layer-cnt">' + doneCount + ' / ' + g.steps.length + '</span></div>' +
          '<div class="oot-guide-body' + (open ? '' : ' collapsed') + '"><ol class="steps-list">' +
          matched.map(({ st, i }) => stepLiHtml(g.id, i, st)).join('') +
          '</ol></div></div>';
      }).filter(Boolean).join('');
      return cards ? '<div class="oot-guide-group"><div class="oot-guide-group-title" style="border-left-color:' + gr.color + '">' + esc(gr.title) + '</div>' + cards + '</div>' : '';
    }).filter(Boolean).join('');
    $('guidesList').innerHTML = html || '<div class="empty-msg">No matching guides.</div>';
  }

  // ===== WALKTHROUGH TAB =====
  function renderWalkthrough() {
    const q = normQ($('walkthroughSearch') ? $('walkthroughSearch').value : '');
    const parts = D.walkthrough || [];
    let firstOpen = true;
    const html = parts.map(pt => {
      const chaps = pt.chapters.map(ch => {
        const matched = ch.steps.map((st, i) => ({ st, i })).filter(({ st }) => !q || normQ(ch.title + ' ' + ch.summary + ' ' + st.text).includes(q));
        if (!matched.length) return '';
        const doneCount = ch.steps.filter((_, i) => state.guideDone.includes(ch.id + '|' + i)).length;
        const open = q ? true : firstOpen;
        firstOpen = false;
        const ico = ch.icon ? '<img class="oot-guide-ico" src="' + esc(D.itemImg(ch.icon)) + '" alt="" loading="lazy" />' : '';
        const photo = ch.photo ? '<img class="wt-photo" src="' + esc(D.photoImg(ch.photo)) + '" alt="' + esc(ch.title) + '" loading="lazy" data-lightbox="' + esc(D.photoImg(ch.photo)) + '" data-cap="' + esc(ch.title + ' — Switch 2') + '" />' : '';
        return '<div class="oot-guide">' +
          '<div class="oot-guide-head" data-gtoggle style="border-left-color:' + pt.color + '">' + ico + '<span>' + esc(ch.title) + '</span><span class="layer-cnt">' + doneCount + ' / ' + ch.steps.length + '</span></div>' +
          '<div class="oot-guide-body' + (open ? '' : ' collapsed') + '">' +
            photo +
            '<p class="wt-summary">' + esc(ch.summary) + '</p>' +
            '<ol class="steps-list">' + matched.map(({ st, i }) => stepLiHtml(ch.id, i, st)).join('') + '</ol>' +
          '</div></div>';
      }).filter(Boolean).join('');
      return chaps ? '<div class="oot-guide-group"><div class="oot-guide-group-title" style="border-left-color:' + pt.color + '">' + esc(pt.part) + '</div>' + chaps + '</div>' : '';
    }).filter(Boolean).join('');
    $('walkthroughList').innerHTML = html || '<div class="empty-msg">No matching walkthrough steps.</div>';
  }

  function openLocPicker(ids, title) {
    $('locPickerTitle').textContent = title || 'Choose a location';
    $('locPickerSub').textContent = ids.length + ' locations on Switch 2 maps';
    $('locPickerList').innerHTML = ids.map(id => {
      const m = MMAP.get(id);
      if (m) return '<button type="button" class="loc-picker-item" data-pick="' + m.id + '"><strong>' + esc(m.name) + '</strong><span>' + esc(zoneName(m.zone || 'hyrule')) + (m.floor ? ' · ' + esc(m.floor) : '') + '</span></button>';
      const z = ZMAP.get(id);
      if (z) return '<button type="button" class="loc-picker-item" data-pick="' + z.id + '"><strong>' + esc(z.name) + '</strong><span>Open Map</span></button>';
      return '';
    }).join('');
    $('locPicker').classList.remove('hidden');
  }

  // ===== AREAS TAB (Areas + Dungeons) =====
  function renderAreas() {
    const q = normQ($('areasSearch').value);
    const list = ZONES.filter(z => z.id !== 'hyrule' && (!q || normQ(z.name + ' ' + z.short + ' ' + z.group).includes(q)));
    $('areasList').innerHTML = list.map(z =>
      '<div class="item-card oot-row" data-open-zone="' + z.id + '">' +
      '<span class="layer-dot" style="background:' + (z.group === 'dungeon' ? '#e0b84c' : '#2fbf8f') + '">' + (z.group === 'dungeon' ? ICONS.temple : ICONS.triforce) + '</span>' +
      '<div class="item-info"><div class="item-title">' + esc(z.name) + '</div><div class="oot-sub">' + (z.group === 'dungeon' ? 'Dungeon · ' + (z.floors ? z.floors.length + ' floors' : '') : 'Switch 2 Area Map') + '</div></div></div>'
    ).join('') || '<div class="empty-msg">No matching areas.</div>';
  }

  // ===== COMPLETION TRACKER (Deduplicated!) =====
  function renderTracker() {
    const total = MARKERS.length;
    const done = state.tracked.filter(id => MMAP.has(id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    $('trackerBadge').textContent = done;
    $('trackerSummary').innerHTML = '<div class="trk-prog-top"><strong>' + done + ' / ' + total + ' Completed</strong><span>' + pct + '%</span></div><div class="trk-bar"><div class="trk-bar-fill" style="width:' + pct + '%"></div></div>';
    const q = normQ($('trackerSearch').value);
    const list = MARKERS.filter(m => {
      const d = state.tracked.includes(m.id);
      return (trkStatus === 'all' || (trkStatus === 'done' ? d : !d)) && (!q || normQ(m.name + ' ' + m.area + ' ' + zoneName(m.zone || 'hyrule') + ' ' + catMeta(m.cat).label).includes(q));
    });
    $('trackerCount').textContent = 'Showing ' + list.length + ' of ' + total;
    $('trackerList').innerHTML = list.length ? list.map(rowHtml).join('') : '<div class="empty-msg">Nothing in this filter.</div>';
  }

  // ===== GLOBAL SEARCH =====
  function buildSearchIndex() {
    const out = [];
    MARKERS.forEach(m => out.push({
      kind: 'marker', id: m.id, name: m.name,
      sub: catMeta(m.cat).label + ' · ' + zoneName(m.zone || 'hyrule') + (m.floor ? ' (' + m.floor + ')' : ''),
      color: catMeta(m.cat).color, icon: ICONS[catMeta(m.cat).icon],
      hay: normQ(m.name + ' ' + m.area + ' ' + zoneName(m.zone || 'hyrule') + ' ' + catMeta(m.cat).label + ' ' + (m.desc || ''))
    }));
    ZONES.forEach(z => {
      if (z.id === 'hyrule') return;
      out.push({
        kind: 'zone', id: z.id, name: z.name,
        sub: z.group === 'dungeon' ? 'Dungeon Map' : 'Switch 2 Area Map',
        color: z.group === 'dungeon' ? '#e0b84c' : '#2fbf8f',
        icon: z.group === 'dungeon' ? ICONS.temple : ICONS.triforce,
        hay: normQ(z.name + ' ' + z.short + ' ' + z.group)
      });
    });
    return out;
  }
  const SEARCH_IDX = buildSearchIndex();
  function runSearch(q, box) {
    const nq = normQ(q);
    if (!nq) { box.classList.add('hidden'); box.innerHTML = ''; return; }
    const hits = SEARCH_IDX.filter(x => x.hay.includes(nq)).slice(0, 14);
    box.innerHTML = hits.length ? hits.map((h, i) =>
      '<button type="button" class="search-hit" data-hit="' + i + '"><span class="layer-dot" style="background:' + h.color + '">' + h.icon + '</span><span class="gsearch-text"><span class="search-hit-name">' + esc(h.name) + '</span><span class="search-hit-meta">' + esc(h.sub) + '</span></span></button>'
    ).join('') : '<div class="empty-msg">No matches for "' + esc(q) + '".</div>';
    box._hits = hits;
    box.classList.remove('hidden');
  }
  function goHit(h) {
    if (h.kind === 'marker') jumpToMarker(h.id);
    else if (h.kind === 'zone') { switchZone(h.id); if (isPhone()) setSidebarCollapsed(true); }
  }

  // ===== TOGGLES & UI =====
  function toggleTracked(id) {
    const i = state.tracked.indexOf(id);
    if (i >= 0) state.tracked.splice(i, 1); else state.tracked.push(id);
    saveState(); renderMarkers(); renderDirectory(); renderTracker();
    const zObj = ZMAP.get(curZone);
    if (zObj && zObj.group === 'dungeon') renderDungeonFloorView(zObj, zObj.floors.find(f => f.id === curFloor));
    if (!$('detailDrawer').classList.contains('hidden') && MMAP.has(id)) openDetail(id, true);
  }
  function toggleFavorite(id) {
    const i = state.favorites.indexOf(id);
    if (i >= 0) state.favorites.splice(i, 1); else state.favorites.push(id);
    saveState(); renderMarkers(); renderCustomPins(); renderLayerList(); renderDirectory(); renderTracker();
    if (!$('detailDrawer').classList.contains('hidden')) {
      if (id.startsWith('pin:')) openCustomPinDetail(id.slice(4)); else openDetail(id, true);
    }
  }
  function setSidebarCollapsed(collapsed) {
    $('sidebar').classList.toggle('collapsed', collapsed);
    $('sidebar').classList.toggle('open', !collapsed);
    document.body.classList.toggle('sidebar-collapsed', collapsed);
    $('expandSidebarBtn').classList.toggle('visible', collapsed);
    setTimeout(() => map && map.invalidateSize(), 260);
  }
  function switchTab(tab) {
    closeDrawer();
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tab));
  }

  function wire() {
    $('collapseSidebarBtn').onclick = () => setSidebarCollapsed(true);
    $('expandSidebarBtn').onclick = () => setSidebarCollapsed(false);
    document.querySelectorAll('.tab-btn').forEach(b => b.onclick = () => switchTab(b.dataset.tab));
    $('closeDrawerBtn').onclick = closeDrawer;
    $('clearHighlightBtn').onclick = clearHighlight;
    $('resetViewBtn').onclick = () => resetView(false);
    $('dropPinHudBtn').onclick = () => dropPinMode ? exitDropPinMode() : enterDropPinMode();
    $('sidebarDropPinBtn').onclick = enterDropPinMode;
    $('cancelDropPinBtn').onclick = exitDropPinMode;

    // Lightbox close
    $('photoLightboxClose').onclick = closeLightbox;
    $('photoLightbox').onclick = e => { if (e.target === $('photoLightbox')) closeLightbox(); };

    // Floor selector clicks
    $('floorBar').onclick = e => {
      const b = e.target.closest('[data-floor]');
      if (b) switchFloor(b.dataset.floor);
    };

    // Dungeon floor view clicks (open marker detail, toggle checkbox, or zoom photo)
    $('dungeonFloorView').onclick = e => {
      const lb = e.target.closest('[data-lightbox]');
      if (lb) { openLightbox(lb.dataset.lightbox, lb.dataset.cap); return; }
      const trk = e.target.closest('[data-trk]');
      if (trk) { e.stopPropagation(); toggleTracked(trk.dataset.trk); return; }
      const card = e.target.closest('[data-open-marker]');
      if (card) openDetail(card.dataset.openMarker, true);
    };

    // Layer toggles
    $('layerList').onclick = e => {
      const row = e.target.closest('.layer-row');
      if (!row) return;
      const c = row.dataset.cat;
      if (activeLayers.has(c)) activeLayers.delete(c); else activeLayers.add(c);
      renderLayerList(); renderMarkers(); renderCustomPins(); renderDirectory();
    };
    $('showAllLayersBtn').onclick = () => { CATS.forEach(c => activeLayers.add(c.id)); renderLayerList(); renderMarkers(); renderCustomPins(); renderDirectory(); };
    $('hideAllLayersBtn').onclick = () => { activeLayers.clear(); renderLayerList(); renderMarkers(); renderCustomPins(); renderDirectory(); };
    $('favoritesOnlyToggle').onchange = e => { favoritesOnly = e.target.checked; renderMarkers(); renderCustomPins(); };
    $('hideCompletedToggle').checked = state.hideCompleted;
    $('hideCompletedToggle').onchange = e => { state.hideCompleted = e.target.checked; saveState(); renderMarkers(); };
    $('dirSearch').oninput = renderDirectory;
    $('areasSearch').oninput = renderAreas;
    $('pinSearch').oninput = renderCustomPinsList;
    $('trackerSearch').oninput = renderTracker;
    $('guideSearch').oninput = renderGuides;
    $('walkthroughSearch').oninput = renderWalkthrough;

    $('trackerStatusChips').onclick = e => {
      const c = e.target.closest('[data-trk-status]');
      if (!c) return;
      trkStatus = c.dataset.trkStatus;
      document.querySelectorAll('#trackerStatusChips .chip').forEach(x => x.classList.toggle('active', x === c));
      renderTracker();
    };

    // Sidebar delegation
    $('sidebar').onclick = e => {
      const lb = e.target.closest('[data-lightbox]');
      if (lb) { openLightbox(lb.dataset.lightbox, lb.dataset.cap); return; }
      const oz = e.target.closest('[data-open-zone]');
      if (oz) {
        switchZone(oz.dataset.openZone);
        if (isPhone()) setSidebarCollapsed(true);
        return;
      }
      const gchk = e.target.closest('[data-gstep]');
      if (gchk) {
        const key = gchk.dataset.gstep;
        const idx = state.guideDone.indexOf(key);
        if (idx >= 0) state.guideDone.splice(idx, 1); else state.guideDone.push(key);
        saveState(); renderGuides(); renderWalkthrough(); return;
      }
      const fav = e.target.closest('[data-fav],[data-detail-fav]');
      if (fav) { e.stopPropagation(); toggleFavorite(fav.dataset.fav || fav.dataset.detailFav); return; }
      const trk = e.target.closest('[data-trk],[data-detail-trk]');
      if (trk) { e.stopPropagation(); toggleTracked(trk.dataset.trk || trk.dataset.detailTrk); return; }
      const edit = e.target.closest('[data-edit-pin]');
      if (edit) { const p = state.customPins.find(x => x.id === edit.dataset.editPin); if (p) openPinModal(p); return; }
      const del = e.target.closest('[data-del-pin]');
      if (del) {
        state.customPins = state.customPins.filter(x => x.id !== del.dataset.delPin);
        saveState(); closeDrawer(); renderCustomPins(); renderCustomPinsList(); renderLayerList(); toast('Pin deleted'); return;
      }
      const gt = e.target.closest('[data-gtoggle]');
      if (gt) { gt.nextElementSibling.classList.toggle('collapsed'); return; }
      const jmp = e.target.closest('[data-jump]');
      if (jmp) { jumpToMarker(jmp.dataset.jump); return; }
      const pk = e.target.closest('[data-pick]');
      if (pk) { openLocPicker(pk.dataset.pick.split(','), pk.dataset.pickTitle); return; }
      const row = e.target.closest('[data-id]');
      if (row) { jumpToMarker(row.dataset.id); return; }
      const cp = e.target.closest('[data-cpin]');
      if (cp) {
        const p = state.customPins.find(x => x.id === cp.dataset.cpin);
        if (p && (p.zone || 'hyrule') !== curZone) switchZone(p.zone || 'hyrule', { silent: true });
        openCustomPinDetail(cp.dataset.cpin);
      }
    };

    $('locPickerClose').onclick = () => $('locPicker').classList.add('hidden');
    $('locPicker').onclick = e => { if (e.target === $('locPicker')) $('locPicker').classList.add('hidden'); };
    $('locPickerList').onclick = e => {
      const b = e.target.closest('[data-pick]');
      if (!b) return;
      $('locPicker').classList.add('hidden');
      jumpToMarker(b.dataset.pick);
    };

    // Pin modal
    $('closePinModalBtn').onclick = closePinModal;
    $('cancelPinModalBtn').onclick = closePinModal;
    $('pinColorSwatches').onclick = e => {
      const b = e.target.closest('.cswatch'); if (!b) return;
      document.querySelectorAll('#pinColorSwatches .cswatch').forEach(x => x.classList.toggle('active', x === b));
      const cur = (document.querySelector('#pinIconGrid .active') || {}).dataset?.pinIcon || 'star';
      renderPinIconGrid(cur);
    };
    $('pinIconGrid').onclick = e => {
      const b = e.target.closest('[data-pin-icon]'); if (!b) return;
      document.querySelectorAll('#pinIconGrid .pin-icon-choice').forEach(x => x.classList.toggle('active', x === b));
    };
    $('pinForm').onsubmit = e => {
      e.preventDefault();
      const name = $('pinNameInput').value.trim(); if (!name) return;
      const color = (document.querySelector('#pinColorSwatches .cswatch.active') || {}).dataset?.color || '#d4a72c';
      const icon = (document.querySelector('#pinIconGrid .active') || {}).dataset?.pinIcon || 'star';
      const notes = $('pinNotesInput').value.trim();
      if (editingPinId) {
        const p = state.customPins.find(x => x.id === editingPinId);
        if (p) Object.assign(p, { name, color, icon, notes });
      } else {
        state.customPins.push({ id: 'cp-' + Date.now().toString(36), name, color, icon, notes, zone: curZone, x: pendingCoords[0], y: pendingCoords[1] });
      }
      saveState(); closePinModal(); renderCustomPins(); renderCustomPinsList(); renderLayerList(); toast('Pin saved');
    };

    // Global Search (sidebar + map button)
    const gs = $('globalSearch'), gsr = $('globalSearchResults'), gsc = $('globalSearchClear');
    gs.oninput = () => { gsc.classList.toggle('hidden', !gs.value); runSearch(gs.value, gsr); };
    gsc.onclick = () => { gs.value = ''; gsc.classList.add('hidden'); gsr.classList.add('hidden'); };
    gsr.onclick = e => { const b = e.target.closest('[data-hit]'); if (!b) return; gsr.classList.add('hidden'); goHit(gsr._hits[+b.dataset.hit]); };

    const ms = $('mapSearch'), msi = $('mapSearchInput'), msr = $('mapSearchResults');
    $('mapSearchBtn').onclick = () => { ms.classList.add('open'); $('mapSearchBtn').classList.add('active'); setTimeout(() => msi.focus(), 40); };
    $('mapSearchClose').onclick = () => { ms.classList.remove('open'); $('mapSearchBtn').classList.remove('active'); msi.value = ''; msr.classList.add('hidden'); };
    msi.oninput = () => runSearch(msi.value, msr);
    msr.onclick = e => { const b = e.target.closest('[data-hit]'); if (!b) return; $('mapSearchClose').click(); goHit(msr._hits[+b.dataset.hit]); };

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (isPhone()) setSidebarCollapsed(true);
    initMap();
    buildZoneSwitcher();
    updateZoneUi();
    renderLayerList();
    renderDirectory();
    renderWalkthrough();
    renderGuides();
    renderAreas();
    renderCustomPinsList();
    renderTracker();
    wire();
    window.OOT_APP = {
      map: () => map,
      switchZone,
      switchFloor,
      goBack,
      zone: () => curZone,
      floor: () => curFloor,
      hoverAt: (x, y, snap) => setHoverTarget(hitTargetAt(x, y, !!snap)),
      hoverTarget: () => hoverTarget
    };
  });
})();
