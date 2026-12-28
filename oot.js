(() => {
  'use strict';
  const STORAGE_KEY = 'loz_oot_map_v1'; // separate from GTA 6's gta6_leonida_map_v1
  const D = window.OOT_DATA;
  const W = D.map.width, H = D.map.height;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const normQ = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  let curH = H, curW = W;
  let curZone = 'hyrule';
  let overlay = null;
  const ll = (x, y) => L.latLng(curH - y, x); // pixel -> CRS.Simple latlng

  const CATS = D.categories;
  const catMeta = id => CATS.find(c => c.id === id) || { id, label: 'Custom Pin', color: '#d4a72c', icon: 'star' };
  const MARKERS = D.markers;
  const MMAP = new Map(MARKERS.map(m => [m.id, m]));

  const ICONS = {
    temple: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M12 3 3 9h18z"/><path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9"/><path d="M3 20h18"/></svg>',
    fairy: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 11c-2-4-6-6-8-4s0 6 4 6c-3 1-4 4-2 5s4-1 6-4c2 3 4 5 6 4s1-4-2-5c4 0 6-4 4-6s-6 0-8 4z"/></svg>',
    skulltula: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="#fff"/><path d="M8 10 4 7M8 14 4 17M16 10l4-3M16 14l4 3M9 8 7 4M15 8l2-4M9 16l-2 4M15 16l2 4"/></svg>',
    heartpiece: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 21S3 14.5 3 8.8C3 5.6 5.4 3.5 8 3.5c1.7 0 3.2.9 4 2.2.8-1.3 2.3-2.2 4-2.2 2.6 0 5 2.1 5 5.3C21 14.5 12 21 12 21z"/><path d="M12 5.7v14" stroke="#ef4444" stroke-width="1.6"/></svg>',
    ocarina: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M4 13c0-4 4-7 9-7 4 0 7 2 7 5s-3 6-8 6c-5 0-8-1-8-4z" fill="#fff" fill-opacity=".25"/><circle cx="11" cy="12" r="1.2" fill="#fff"/><circle cx="15" cy="11" r="1.2" fill="#fff"/><path d="M4 13H2"/></svg>',
    shop: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M3 9 5 4h14l2 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/></svg>',
    bean: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 21V11"/><path d="M12 13c-4 0-6-2-6-5 3 0 6 2 6 5z" fill="#fff"/><path d="M12 11c0-3 2-5 6-5 0 3-2 5-6 5z" fill="#fff"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="#fff"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a6 6 0 0 0-6 6c0 4.5 6 12 6 12s6-7.5 6-12a6 6 0 0 0-6-6zm0 8.5A2.5 2.5 0 1 1 12 5a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    triforce: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3l4 7H8zM7.5 11l4 7h-8zM16.5 11l4 7h-8z"/></svg>',
    sword: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M5 19 19 5M14 4h6v6M4 15l5 5M7 17l-3 3"/></svg>',
    rupee: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2 6 8v8l6 6 6-6V8z"/></svg>',
    chest: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 10a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v9H3z"/><path d="M3 12h18M10 12v3h4v-3"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M5 3v18h2v-7h11l-2.5-4L18 6H7V3z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 21S3 14.5 3 8.8C3 5.6 5.4 3.5 8 3.5c1.7 0 3.2.9 4 2.2.8-1.3 2.3-2.2 4-2.2 2.6 0 5 2.1 5 5.3C21 14.5 12 21 12 21z"/></svg>',
    skull: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a8 8 0 0 0-8 8c0 3 1.5 5 3 6v3h3v-2h1v2h2v-2h1v2h3v-3c1.5-1 3-3 3-6a8 8 0 0 0-8-8zM8.5 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm7 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>'
  };
  const PIN_CHOICES = [['star', 'Star'], ['triforce', 'Triforce'], ['sword', 'Sword'], ['chest', 'Chest'], ['rupee', 'Rupee'], ['heart', 'Heart'], ['flag', 'Flag'], ['skull', 'Skull'], ['pin', 'Pin']];

  const defaultState = { fav: [], tracked: [], customPins: [], hideCompleted: false, layersOff: CATS.filter(c => !c.defaultOn).map(c => c.id), customPinsOn: true };
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch { return structuredClone(defaultState); }
  }
  let state = loadState();
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }

  let toastTimer;
  function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.remove('hidden'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 2200); }

  const activeLayers = new Set(CATS.filter(c => !state.layersOff.includes(c.id)).map(c => c.id));
  let favoritesOnly = false;
  let dropPinMode = false;
  let highlighted = new Set();
  let map;
  const markerLayers = new Map(); // id -> L.marker
  const customLayers = new Map();

  const TRACKED_CHECK = '<span class="tracked-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.5 12.5 9.8 17.8 19.8 6.6" fill="none" stroke="#052e16" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 12.5 9.8 17.8 19.8 6.6" fill="none" stroke="#22e06a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  function pinIcon(color, svg, opts = {}) {
    const tracked = !!opts.tracked;
    return L.divIcon({
      className: 'oot-pin-icon',
      iconSize: [36, 46],
      iconAnchor: [18, 46],
      html: '<div class="gta-pin-wrap' + (tracked ? ' is-tracked' : '') + (opts.pulse ? ' oot-pulse' : '') + '"><svg class="pin-needle" viewBox="0 0 36 46" aria-hidden="true"><path d="M18 45.2C16.2 40.5 2.2 28.6 2.2 17.6a15.8 15.8 0 1 1 31.6 0c0 11-14 22.9-15.8 27.6z" fill="' + color + '" stroke="#0a0b12" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 43.4C16.4 38.9 3.6 27.9 3.6 17.6a14.4 14.4 0 1 1 28.8 0c0 10.3-12.8 21.3-14.4 25.8z" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="1.3" stroke-linejoin="round"/></svg><div class="gta-pin' + (opts.fav ? ' fav' : '') + (tracked ? ' tracked' : '') + '">' + svg + (opts.fav ? '<span class="fav-star">★</span>' : '') + '</div>' + (tracked ? TRACKED_CHECK : '') + '</div>'
    });
  }

  // ===== MAP =====
  function initMap() {
    const bounds = L.latLngBounds([0, 0], [H, W]);
    map = L.map('map', {
      crs: L.CRS.Simple, minZoom: -3, maxZoom: 2, zoomSnap: 0.25, zoomDelta: 0.5,
      zoomControl: false, attributionControl: true, maxBounds: bounds.pad(0.3), maxBoundsViscosity: 0.8,
      zoomAnimation: true, markerZoomAnimation: true, fadeAnimation: false
    });
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    map.attributionControl.setPrefix('');
    map.attributionControl.addAttribution('Hyrule map: Nintendo (The Legend of Zelda: Ocarina of Time, Switch 2) · Fan-made map');
    overlay = L.imageOverlay(D.map.url, bounds, { className: 'oot-map-image' }).addTo(map);
    resetView(false);
    const applyScale = () => {
      const z = map.getZoom();
      const el = $('map');
      el.classList.toggle('pins-farther', z <= -2);
      el.classList.toggle('pins-far', z > -2 && z <= -1.25);
      el.classList.toggle('pins-mid', z > -1.25 && z < 0.5);
      el.classList.toggle('pins-close', z >= 0.5);
      el.dataset.zoom = String(Math.round(z));
      updateLabels();
    };
    map.on('zoom zoomend moveend resize', applyScale);
    map.on('zoomend', onZoomMaybeSwitch);
    map.on('mousemove', e => {
      $('coordsValue').innerHTML = 'X: ' + Math.round(e.latlng.lng) + ' &nbsp; Y: ' + Math.round(H - e.latlng.lat);
    });
    map.on('click', e => {
      if (dropPinMode) { openPinModal(px(e.latlng)); setDropPinMode(false); return; }
      if (!$('sidebar').classList.contains('collapsed')) setSidebarCollapsed(true);
    });
    map.on('contextmenu', e => openPinModal(px(e.latlng)));
    applyScale();
  }
  const px = latlng => ({ x: Math.round(latlng.lng), y: Math.round(curH - latlng.lat) });
  function resetView(anim = true) {
    if (curZone !== 'hyrule') {
      const b = L.latLngBounds([0, 0], [curH, curW]);
      map.fitBounds(b, { animate: anim, padding: [16, 16] });
      return;
    }
    const b = L.latLngBounds(ll(180, 1280), ll(1860, 60));
    map.fitBounds(b, { animate: anim, padding: [10, 10] });
    if (isPhone()) {
      // Zoom in so the landscape overworld fills the tall phone screen instead of leaving huge parchment bands.
      const z = map.getBoundsZoom(b, false, L.point(10, 10));
      map.setView(b.getCenter(), Math.min(map.getMaxZoom(), z + 1.35), { animate: anim });
    }
  }

  function setSidebarCollapsed(c) {
    $('sidebar').classList.toggle('collapsed', c);
    $('expandSidebarBtn').classList.toggle('visible', c);
    document.body.classList.toggle('sidebar-collapsed', c);
    setTimeout(() => map && map.invalidateSize(), 300);
  }
  const isPhone = () => window.innerWidth <= 820;

  // ===== MARKERS =====
  function renderMarkers() {
    const favSet = new Set(state.fav), trk = new Set(state.tracked);
    for (const m of MARKERS) {
      const isFav = favSet.has(m.id), isTrk = trk.has(m.id), hi = highlighted.has(m.id);
      const inZone = (m.zone || 'hyrule') === curZone;
      const show = inZone && (hi || (activeLayers.has(m.cat) && (!favoritesOnly || isFav) && !(isTrk && state.hideCompleted)));
      const existing = markerLayers.get(m.id);
      if (!show) { if (existing) { map.removeLayer(existing); markerLayers.delete(m.id); } continue; }
      const meta = catMeta(m.cat);
      const icon = pinIcon(meta.color, ICONS[meta.icon] || ICONS.pin, { fav: isFav, tracked: isTrk, pulse: hi });
      if (existing) { existing.setIcon(icon); existing.setZIndexOffset(hi ? 900 : isFav ? 500 : 100); }
      else {
        const mk = L.marker(ll(m.x, m.y), { icon, keyboard: false, riseOnHover: true });
        mk.bindTooltip('<div style="font-weight:700">' + esc(m.name) + '</div><div style="font-size:10.5px;color:#98a2bf">' + esc(meta.label) + ' · ' + esc(m.area) + '</div>', { direction: 'top', offset: [0, -44] });
        mk.on('click', () => openDetail(m.id));
        mk.addTo(map);
        markerLayers.set(m.id, mk);
      }
    }
    for (const [id, mk] of customLayers) { map.removeLayer(mk); }
    customLayers.clear();
    if (state.customPinsOn !== false) {
      for (const p of state.customPins) {
        if ((p.zone || 'hyrule') !== curZone) continue;
        const mk = L.marker(ll(p.x, p.y), { icon: pinIcon(p.color || '#d4a72c', ICONS[p.icon] || ICONS.star), keyboard: false, zIndexOffset: 700 });
        mk.bindTooltip('<div style="font-weight:700">' + esc(p.name) + '</div><div style="font-size:10.5px;color:#e8c766">Custom Pin · X: ' + p.x + ', Y: ' + p.y + '</div>', { direction: 'top', offset: [0, -44] });
        mk.on('click', () => openCustomDetail(p.id));
        mk.addTo(map);
        customLayers.set(p.id, mk);
      }
    }
  }

  function flyTo(x, y, zoom) {
    map.flyTo(ll(x, y), Math.max(map.getZoom(), zoom == null ? 0.5 : zoom), { duration: 0.6 });
  }
  function highlight(ids, label) {
    highlighted = new Set(ids);
    renderMarkers();
    if (!ids.length) { $('highlightBanner').classList.add('hidden'); return; }
    $('highlightBannerText').textContent = label + ' (' + ids.length + ' location' + (ids.length > 1 ? 's' : '') + ')';
    $('highlightBanner').classList.remove('hidden');
    const pts = ids.map(id => MMAP.get(id)).filter(Boolean);
    if (pts.length === 1) flyTo(pts[0].x, pts[0].y, 0.5);
    else if (pts.length > 1) map.flyToBounds(L.latLngBounds(pts.map(p => ll(p.x, p.y))).pad(0.3), { maxZoom: 0.5, duration: 0.6 });
  }

  // ===== LABELS =====
  const labelItems = [];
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
      span.style.setProperty('--lbl-scale', String(phone ? 0.9 : 1));
      span.classList.remove('lbl-collide');
      if (op <= 0.02) return;
      // Keep every label on its real map coordinate. Do not pull off-screen labels back into view.
      span.style.setProperty('--lbl-nudge', '0px');
      const r = span.getBoundingClientRect();
      const mr = $('map').getBoundingClientRect();
      if (r.right < mr.left || r.left > mr.right || r.bottom < mr.top || r.top > mr.bottom) return;
      const hit = kept.some(k => !(r.right + 2 < k.left || r.left - 2 > k.right || r.bottom + 2 < k.top || r.top - 2 > k.bottom));
      if (hit) { span.classList.add('lbl-collide'); return; }
      kept.push(r);
    });
  }

  // ===== SIDE PANEL: LAYERS + DIRECTORY =====
  function renderLayerList() {
    const counts = {};
    MARKERS.forEach(m => counts[m.cat] = (counts[m.cat] || 0) + 1);
    let html = CATS.map(c => '<div class="layer-item ' + (activeLayers.has(c.id) ? '' : 'off') + '" data-layer="' + c.id + '">' +
      '<div class="layer-dot" style="background:' + c.color + '">' + ICONS[c.icon] + '</div>' +
      '<span class="layer-name">' + esc(c.label) + '</span><span class="layer-cnt">' + (counts[c.id] || 0) + '</span></div>').join('');
    html += '<div class="layer-item ' + (state.customPinsOn === false ? 'off' : '') + '" data-layer="custom-pins"><div class="layer-dot" style="background:#d4a72c">' + ICONS.star + '</div><span class="layer-name">My Custom Pins</span><span class="layer-cnt">' + state.customPins.length + '</span></div>';
    $('layerList').innerHTML = html;
    $('layerList').querySelectorAll('.layer-item').forEach(el => el.onclick = () => {
      const id = el.dataset.layer;
      if (id === 'custom-pins') state.customPinsOn = state.customPinsOn === false;
      else if (activeLayers.has(id)) activeLayers.delete(id); else activeLayers.add(id);
      persistLayers(); renderLayerList(); renderMarkers();
    });
    $('favCountPill').textContent = state.fav.length;
  }
  function persistLayers() { state.layersOff = CATS.filter(c => !activeLayers.has(c.id)).map(c => c.id); saveState(); }

  function rowHtml(m) {
    const meta = catMeta(m.cat);
    const done = state.tracked.includes(m.id), fav = state.fav.includes(m.id);
    return '<div class="item-card oot-row' + (done ? ' is-tracked' : '') + '" data-open="' + m.id + '">' +
      '<div class="item-card-top">' +
      '<div class="layer-dot" style="background:' + meta.color + '">' + ICONS[meta.icon] + '</div>' +
      '<div class="item-info"><div class="item-title">' + esc(m.name) + '</div><div class="oot-sub">' + esc(meta.label) + ' · ' + esc(m.area) + '</div></div>' +
      '<button type="button" class="oot-mini' + (fav ? ' on' : '') + '" data-fav="' + m.id + '" title="Favorite">' + (fav ? '★' : '☆') + '</button>' +
      '<button type="button" class="trk-check' + (done ? ' done' : '') + '" data-trk="' + m.id + '" title="Mark done">' + (done ? '✓' : '') + '</button>' +
      '</div></div>';
  }
  function wireRows(root) {
    root.querySelectorAll('[data-open]').forEach(el => el.onclick = e => {
      if (e.target.closest('[data-fav],[data-trk]')) return;
      jumpToMarker(el.dataset.open);
    });
    root.querySelectorAll('[data-fav]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleFav(b.dataset.fav); });
    root.querySelectorAll('[data-trk]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleTracked(b.dataset.trk); });
  }
  function renderDirectory() {
    const q = normQ($('dirSearch').value);
    const list = MARKERS.filter(m => activeLayers.has(m.cat) && (!q || normQ(m.name + ' ' + m.area + ' ' + catMeta(m.cat).label).includes(q)));
    $('directoryList').innerHTML = list.length ? list.map(rowHtml).join('') : '<p class="hint-text">No locations match.</p>';
    wireRows($('directoryList'));
  }

  function toggleFav(id) {
    const i = state.fav.indexOf(id);
    if (i >= 0) state.fav.splice(i, 1); else state.fav.push(id);
    saveState(); refreshAll();
  }
  function toggleTracked(id) {
    const i = state.tracked.indexOf(id);
    if (i >= 0) state.tracked.splice(i, 1); else state.tracked.push(id);
    saveState(); refreshAll();
  }
  function refreshAll() {
    renderMarkers(); renderLayerList(); renderDirectory(); renderTracker(); renderCustomPinsList();
    if (currentDetail) { if (currentDetail.kind === 'marker') openDetail(currentDetail.id, true); else openCustomDetail(currentDetail.id, true); }
  }

  // ===== DETAIL =====
  let currentDetail = null;
  function openDetail(id, keep) {
    const m = MMAP.get(id);
    if (!m) return;
    currentDetail = { kind: 'marker', id };
    const meta = catMeta(m.cat);
    const fav = state.fav.includes(id), done = state.tracked.includes(id);
    let html = '<div class="oot-detail">' +
      '<div class="oot-detail-head"><div class="layer-dot big" style="background:' + meta.color + '">' + ICONS[meta.icon] + '</div><div><h2>' + esc(m.name) + '</h2><div class="oot-sub">' + esc(meta.label) + ' · ' + esc(m.area) + '</div></div></div>' +
      '<p class="oot-desc">' + esc(m.desc || '') + '</p>' +
      '<div class="oot-coords">X: ' + m.x + ' &nbsp; Y: ' + m.y + '</div>' +
      '<div class="oot-actions">' +
      '<button type="button" class="btn-secondary" id="detailFlyBtn">📍 Show on map</button>' +
      '<button type="button" class="btn-secondary' + (fav ? ' on' : '') + '" id="detailFavBtn">' + (fav ? '★ Favorited' : '☆ Favorite') + '</button>' +
      '<button type="button" class="btn-secondary' + (done ? ' done' : '') + '" id="detailDoneBtn">' + (done ? '✓ Completed' : 'Mark complete') + '</button>' +
      '</div>';
    if (Array.isArray(m.steps) && m.steps.length) {
      html += '<div class="steps-card" style="border-color:' + meta.color + '66"><div class="steps-head"><span>📋 STEPS</span><span class="steps-count">' + m.steps.length + ' steps</span></div><ol class="steps-list">' + m.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol></div>';
    }
    html += '</div>';
    $('drawerContent').innerHTML = html;
    $('detailDrawer').classList.remove('hidden');
    setSidebarCollapsed(false);
    $('detailFlyBtn').onclick = () => { flyTo(m.x, m.y, 0.5); if (isPhone()) setSidebarCollapsed(true); };
    $('detailFavBtn').onclick = () => toggleFav(id);
    $('detailDoneBtn').onclick = () => toggleTracked(id);
    if (!keep) flyTo(m.x, m.y, 0.25);
  }
  function openCustomDetail(id) {
    const p = state.customPins.find(x => x.id === id);
    if (!p) return;
    currentDetail = { kind: 'custom', id };
    $('drawerContent').innerHTML = '<div class="oot-detail"><div class="oot-detail-head"><div class="layer-dot big" style="background:' + (p.color || '#d4a72c') + '">' + (ICONS[p.icon] || ICONS.star) + '</div><div><h2>' + esc(p.name) + '</h2><div class="oot-sub">Custom Pin</div></div></div>' +
      (p.notes ? '<p class="oot-desc">' + esc(p.notes) + '</p>' : '') +
      '<div class="oot-coords">X: ' + p.x + ' &nbsp; Y: ' + p.y + '</div>' +
      '<div class="oot-actions"><button type="button" class="btn-secondary" id="cpEdit">✏️ Edit</button><button type="button" class="btn-secondary" id="cpDel">🗑 Delete</button></div></div>';
    $('detailDrawer').classList.remove('hidden');
    setSidebarCollapsed(false);
    $('cpEdit').onclick = () => openPinModal({ x: p.x, y: p.y }, p);
    $('cpDel').onclick = () => { state.customPins = state.customPins.filter(x => x.id !== id); saveState(); closeDrawer(); refreshAll(); toast('Pin deleted'); };
  }
  function closeDrawer() { currentDetail = null; $('detailDrawer').classList.add('hidden'); }

  // ===== CUSTOM PINS =====
  let pendingCoords = null, editingPin = null, selColor = '#d4a72c';
  function setDropPinMode(on) {
    dropPinMode = on;
    $('dropPinBanner').classList.toggle('hidden', !on);
    $('map').classList.toggle('drop-pin-cursor', on);
    if (on && isPhone()) setSidebarCollapsed(true);
  }
  function renderPinIconGrid(sel) {
    $('pinIconGrid').innerHTML = PIN_CHOICES.map(([k, label]) => '<button type="button" class="pin-icon-choice' + (k === sel ? ' active' : '') + '" data-pin-icon="' + k + '" title="' + label + '"><span class="oot-choice-ico" style="background:' + selColor + '">' + ICONS[k] + '</span><span>' + label + '</span></button>').join('');
    $('pinIconGrid').querySelectorAll('[data-pin-icon]').forEach(b => b.onclick = () => { $('pinIconInput').value = b.dataset.pinIcon; renderPinIconGrid(b.dataset.pinIcon); });
  }
  function openPinModal(coords, existing) {
    pendingCoords = coords; editingPin = existing || null;
    $('pinModalTitle').textContent = existing ? 'Edit Custom Pin' : 'Add Custom Pin';
    $('pinModalCoords').textContent = 'X: ' + coords.x + ', Y: ' + coords.y;
    $('pinNameInput').value = existing ? existing.name : '';
    $('pinNotesInput').value = existing ? (existing.notes || '') : '';
    selColor = existing ? (existing.color || '#d4a72c') : '#d4a72c';
    $('pinColorSwatches').querySelectorAll('.cswatch').forEach(s => s.classList.toggle('active', s.dataset.color === selColor));
    const ic = existing ? (existing.icon || 'star') : 'star';
    $('pinIconInput').value = ic;
    renderPinIconGrid(ic);
    $('pinModal').classList.remove('hidden');
    setTimeout(() => $('pinNameInput').focus(), 50);
  }
  function closePinModal() { $('pinModal').classList.add('hidden'); editingPin = null; }
  function renderCustomPinsList() {
    const q = normQ($('pinSearch').value);
    const list = state.customPins.filter(p => !q || normQ(p.name + ' ' + (p.notes || '')).includes(q));
    $('pinsBadge').textContent = state.customPins.length;
    $('customPinsList').innerHTML = list.length ? list.map(p => '<div class="item-card oot-row" data-cp="' + p.id + '"><div class="item-card-top"><div class="layer-dot" style="background:' + (p.color || '#d4a72c') + '">' + (ICONS[p.icon] || ICONS.star) + '</div><div class="item-info"><div class="item-title">' + esc(p.name) + '</div><div class="oot-sub">X: ' + p.x + ', Y: ' + p.y + (p.notes ? ' · ' + esc(p.notes) : '') + '</div></div></div></div>').join('') : '<p class="hint-text">No custom pins yet. Use “Drop New Pin on Map”.</p>';
    $('customPinsList').querySelectorAll('[data-cp]').forEach(el => el.onclick = () => { const p = state.customPins.find(x => x.id === el.dataset.cp); if (p) { flyTo(p.x, p.y, 0.5); openCustomDetail(p.id); } });
  }

  // ===== AREAS =====
  function renderAreas() {
    const q = normQ($('areasSearch').value);
    const groups = [[1, 'Big Regions'], [2, 'Villages, Landmarks & Areas'], [3, 'Small Areas']];
    let html = '';
    groups.forEach(([t, title]) => {
      const items = D.regions.filter(r => r.tier === t && (!q || normQ(r.name).includes(q))).sort((a, b) => a.name.localeCompare(b.name));
      if (!items.length) return;
      html += '<div class="areas-group"><div class="areas-group-title"><span>' + title + '</span><span class="areas-count">' + items.length + '</span></div>' +
        items.map(r => '<button class="area-row tier' + t + '" data-area="' + esc(r.name) + '"><span class="area-dot"></span><span class="area-name">' + esc(r.name) + '</span></button>').join('') + '</div>';
    });
    $('areasList').innerHTML = html || '<p class="hint-text">No areas match.</p>';
    $('areasList').querySelectorAll('[data-area]').forEach(b => b.onclick = () => {
      const r = D.regions.find(x => x.name === b.dataset.area);
      if (!r) return;
      flyTo(r.x, r.y, r.tier === 1 ? -1 : 0);
      toast('📍 ' + r.name);
      if (isPhone()) setSidebarCollapsed(true);
    });
  }

  // ===== GUIDES =====
  function guideDoneKey(gid, i) { return gid + ':' + i; }
  function renderGuides() {
    if (!state.guideDone) state.guideDone = [];
    const q = normQ(($('guideSearch') && $('guideSearch').value) || '');
    const groups = D.guideGroups || [];
    let html = '';
    groups.forEach(grp => {
      const guides = grp.guides.filter(g => !q || normQ(grp.title + ' ' + g.title + ' ' + g.steps.map(st => st.text).join(' ')).includes(q));
      if (!guides.length) return;
      html += '<div class="oot-guide-group"><div class="oot-guide-group-title" style="border-left-color:' + grp.color + '">' + esc(grp.title) + '</div>';
      guides.forEach(g => {
        const doneN = g.steps.filter((_, i) => state.guideDone.includes(guideDoneKey(g.id, i))).length;
        html += '<div class="oot-guide" data-guide="' + g.id + '">' +
          '<button type="button" class="oot-guide-head" style="border-left-color:' + g.color + '"><span>' + esc(g.title) + '</span><span class="steps-count">' + doneN + ' / ' + g.steps.length + '</span></button>' +
          '<div class="steps-card oot-guide-body hidden" style="border-color:' + g.color + '66"><ol class="steps-list">' +
          g.steps.map((st, i) => {
            const done = state.guideDone.includes(guideDoneKey(g.id, i));
            const ids = (st.ids || []).filter(id => MMAP.has(id));
            return '<li class="' + (done ? 'guide-step-done' : '') + '"><label class="guide-check"><input type="checkbox" data-gstep="' + g.id + '|' + i + '"' + (done ? ' checked' : '') + ' /></label><span>' + esc(st.text) + '</span>' +
              (ids.length ? ' <button type="button" class="oot-step-loc" data-step="' + g.id + '|' + i + '">📍 ' + (ids.length > 1 ? ids.length + ' locations' : 'Show') + '</button>' : '') + '</li>';
          }).join('') +
          '</ol></div></div>';
      });
      html += '</div>';
    });
    $('guidesList').innerHTML = html || '<p class="hint-text">No guides match.</p>';
    $('guidesList').querySelectorAll('.oot-guide-head').forEach(h => h.onclick = () => h.nextElementSibling.classList.toggle('hidden'));
    $('guidesList').querySelectorAll('[data-gstep]').forEach(inp => inp.onchange = () => {
      const key = inp.dataset.gstep.replace('|', ':');
      const i = state.guideDone.indexOf(key);
      if (inp.checked && i < 0) state.guideDone.push(key);
      if (!inp.checked && i >= 0) state.guideDone.splice(i, 1);
      saveState();
      const li = inp.closest('li');
      if (li) li.classList.toggle('guide-step-done', inp.checked);
    });
    $('guidesList').querySelectorAll('[data-step]').forEach(b => b.onclick = () => {
      const [gid, i] = b.dataset.step.split('|');
      let found = null;
      (D.guideGroups || []).forEach(grp => grp.guides.forEach(g => { if (g.id === gid) found = g; }));
      if (!found) return;
      const ids = (found.steps[+i].ids || []).filter(id => MMAP.has(id));
      if (ids.length > 1) openLocPicker(ids, found.steps[+i].text);
      else if (ids.length === 1) jumpToMarker(ids[0]);
    });
    const first = $('guidesList').querySelector('.oot-guide-body');
    if (first) first.classList.remove('hidden');
  }
  function openLocPicker(ids, title) {
    $('locPickerTitle').textContent = 'Choose a location';
    $('locPickerSub').textContent = title;
    $('locPickerList').innerHTML = ids.map(id => { const m = MMAP.get(id); const meta = catMeta(m.cat); return '<button type="button" class="loc-row" data-pick="' + id + '"><span class="layer-dot loc-row-pin" style="background:' + meta.color + '">' + ICONS[meta.icon] + '</span><span class="loc-row-text"><span class="loc-row-name">' + esc(m.name) + '</span><span class="loc-row-area">' + esc(m.area) + ' · ' + esc(zoneName(m.zone || 'hyrule')) + '</span></span><span class="loc-row-go">›</span></button>'; }).join('');
    $('locPicker').classList.remove('hidden');
    $('locPickerList').querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { $('locPicker').classList.add('hidden'); jumpToMarker(b.dataset.pick); });
  }

  // ===== TRACKER =====
  let trkStatus = 'all';
  function renderTracker() {
    const done = MARKERS.filter(m => state.tracked.includes(m.id)).length;
    const pct = Math.round(done / MARKERS.length * 100);
    $('trackerSummary').innerHTML = '<div class="trk-overall"><div class="trk-overall-top"><span>✅ Ocarina of Time Progress</span><b>' + done + ' / ' + MARKERS.length + ' · ' + pct + '%</b></div><div class="trk-bar big"><span style="width:' + pct + '%"></span></div></div>' +
      '<div class="trk-groups">' + CATS.map(c => { const l = MARKERS.filter(m => m.cat === c.id); const d = l.filter(m => state.tracked.includes(m.id)).length; return '<div class="trk-group"><div class="trk-group-top"><span>' + esc(c.short) + '</span><b>' + d + ' / ' + l.length + '</b></div><div class="trk-bar"><span style="width:' + (l.length ? Math.round(d / l.length * 100) : 0) + '%"></span></div></div>'; }).join('') + '</div>';
    $('trackerBadge').textContent = done;
    $('hideCompletedToggle').checked = !!state.hideCompleted;
    const q = normQ($('trackerSearch').value);
    const list = MARKERS.filter(m => { const d = state.tracked.includes(m.id); return (trkStatus === 'all' || (trkStatus === 'done' ? d : !d)) && (!q || normQ(m.name + ' ' + m.area + ' ' + catMeta(m.cat).label).includes(q)); });
    $('trackerCount').textContent = list.length + ' shown';
    $('trackerList').innerHTML = list.map(rowHtml).join('') || '<p class="hint-text">Nothing here.</p>';
    wireRows($('trackerList'));
  }

  // ===== SEARCH =====
  function searchIndex() {
    const out = [];
    MARKERS.forEach(m => out.push({ kind: 'marker', id: m.id, name: m.name, sub: catMeta(m.cat).label + ' · ' + m.area + ' · ' + zoneName(m.zone || 'hyrule'), color: catMeta(m.cat).color, icon: ICONS[catMeta(m.cat).icon], hay: normQ(m.name + ' ' + m.area + ' ' + catMeta(m.cat).label + ' ' + zoneName(m.zone || 'hyrule') + ' ' + (m.desc || '')) }));
    D.regions.forEach(r => out.push({ kind: 'area', id: r.name, name: r.name, sub: 'Hyrule area', color: '#e8c766', icon: '🧭', hay: normQ(r.name + ' area region') }));
    (D.guideGroups || []).forEach(grp => grp.guides.forEach(g => out.push({ kind: 'guide', id: g.id, name: g.title, sub: 'Guide · ' + grp.title, color: g.color, icon: '📜', hay: normQ(grp.title + ' ' + g.title + ' guide steps ' + g.steps.map(st => st.text).join(' ')) })));
    state.customPins.forEach(p => out.push({ kind: 'custom', id: p.id, name: p.name, sub: 'Custom Pin · X: ' + p.x + ', Y: ' + p.y, color: p.color, icon: ICONS[p.icon] || ICONS.star, hay: normQ(p.name + ' ' + (p.notes || '') + ' custom pin') }));
    return out;
  }
  function resultsHtml(q) {
    q = normQ(q);
    if (!q) return '';
    const words = q.split(' ');
    const hits = searchIndex().filter(it => words.every(w => it.hay.includes(w))).slice(0, 30);
    if (!hits.length) return '<div class="search-empty">No results for “' + esc(q) + '”</div>';
    return hits.map(h => '<button type="button" class="search-hit oot-hit" data-kind="' + h.kind + '" data-id="' + esc(h.id) + '"><span class="layer-dot" style="background:' + h.color + '">' + h.icon + '</span><span class="oot-hit-text"><b>' + esc(h.name) + '</b><small>' + esc(h.sub) + '</small></span></button>').join('');
  }
  function goHit(kind, id) {
    closeSearch();
    if (kind === 'marker') { jumpToMarker(id); }
    else if (kind === 'area') { const r = D.regions.find(x => x.name === id); if (r) flyTo(r.x, r.y, 0); if (isPhone()) setSidebarCollapsed(true); }
    else if (kind === 'guide') { switchTab('steps'); closeDrawer(); setSidebarCollapsed(false); const g = $('guidesList').querySelector('[data-guide="' + id + '"] .oot-guide-body'); if (g) g.classList.remove('hidden'); }
    else if (kind === 'custom') { const p = state.customPins.find(x => x.id === id); if (p) { switchZone(p.zone || 'hyrule', { silent: true }); flyTo(p.x, p.y, 0.5); openCustomDetail(p.id); } }
  }
  function closeSearch() {
    $('globalSearchResults').classList.add('hidden');
    $('mapSearch').classList.remove('open');
    $('mapSearchResults').classList.add('hidden');
  }
  function wireSearch(inp, drop, clearBtn) {
    inp.addEventListener('input', () => {
      const html = resultsHtml(inp.value);
      drop.innerHTML = html;
      drop.classList.toggle('hidden', !html);
      if (clearBtn) clearBtn.classList.toggle('hidden', !inp.value);
    });
    inp.addEventListener('focus', () => { if (inp.value) { drop.innerHTML = resultsHtml(inp.value); drop.classList.remove('hidden'); } });
    drop.addEventListener('click', e => { const b = e.target.closest('[data-kind]'); if (b) goHit(b.dataset.kind, b.dataset.id); });
  }

  function switchTab(name) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + name));
  }

  // ===== EVENTS =====
  function wire() {
    $('collapseSidebarBtn').onclick = () => setSidebarCollapsed(true);
    $('expandSidebarBtn').onclick = () => setSidebarCollapsed(false);
    document.querySelectorAll('.tab-btn').forEach(b => b.onclick = () => { switchTab(b.dataset.tab); closeDrawer(); });
    $('closeDrawerBtn').onclick = closeDrawer;
    $('showAllLayersBtn').onclick = () => { CATS.forEach(c => activeLayers.add(c.id)); state.customPinsOn = true; persistLayers(); renderLayerList(); renderMarkers(); renderDirectory(); };
    $('hideAllLayersBtn').onclick = () => { activeLayers.clear(); state.customPinsOn = false; persistLayers(); renderLayerList(); renderMarkers(); renderDirectory(); };
    $('favoritesOnlyToggle').onchange = e => { favoritesOnly = e.target.checked; renderMarkers(); };
    $('dirSearch').oninput = renderDirectory;
    $('areasSearch').oninput = renderAreas;
    $('pinSearch').oninput = renderCustomPinsList;
    $('trackerSearch').oninput = renderTracker;
    $('hideCompletedToggle').onchange = e => { state.hideCompleted = e.target.checked; saveState(); renderMarkers(); };
    $('trackerStatusChips').querySelectorAll('[data-trk-status]').forEach(b => b.onclick = () => { trkStatus = b.dataset.trkStatus; $('trackerStatusChips').querySelectorAll('[data-trk-status]').forEach(x => x.classList.toggle('active', x === b)); renderTracker(); });
    $('resetViewBtn').onclick = () => resetView(true);
    $('clearHighlightBtn').onclick = () => highlight([], '');
    $('dropPinHudBtn').onclick = () => setDropPinMode(!dropPinMode);
    $('sidebarDropPinBtn').onclick = () => { setDropPinMode(true); toast('Tap the map where you want your pin'); };
    $('cancelDropPinBtn').onclick = () => setDropPinMode(false);
    $('closePinModalBtn').onclick = closePinModal;
    $('cancelPinModalBtn').onclick = closePinModal;
    $('pinColorSwatches').querySelectorAll('.cswatch').forEach(s => s.onclick = () => { selColor = s.dataset.color; $('pinColorSwatches').querySelectorAll('.cswatch').forEach(x => x.classList.toggle('active', x === s)); renderPinIconGrid($('pinIconInput').value); });
    $('pinForm').onsubmit = e => {
      e.preventDefault();
      const name = $('pinNameInput').value.trim();
      if (!name) return;
      const data = { name, notes: $('pinNotesInput').value.trim(), color: selColor, icon: $('pinIconInput').value, x: pendingCoords.x, y: pendingCoords.y, zone: curZone };
      if (editingPin) Object.assign(editingPin, data);
      else state.customPins.push(Object.assign({ id: 'ootpin-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) }, data));
      state.customPinsOn = true;
      saveState(); closePinModal(); closeDrawer(); refreshAll();
      toast('📌 Pin saved');
    };
    $('locPickerClose').onclick = () => $('locPicker').classList.add('hidden');
    $('locPicker').onclick = e => { if (e.target === $('locPicker')) $('locPicker').classList.add('hidden'); };
    wireSearch($('globalSearch'), $('globalSearchResults'), $('globalSearchClear'));
    wireSearch($('mapSearchInput'), $('mapSearchResults'), null);
    $('globalSearchClear').onclick = () => { $('globalSearch').value = ''; $('globalSearchResults').classList.add('hidden'); $('globalSearchClear').classList.add('hidden'); };
    $('mapSearchBtn').onclick = () => { $('mapSearch').classList.add('open'); setTimeout(() => $('mapSearchInput').focus(), 50); };
    $('mapSearchClose').onclick = () => { $('mapSearch').classList.remove('open'); $('mapSearchResults').classList.add('hidden'); };
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeSearch(); closePinModal(); $('locPicker').classList.add('hidden'); } });
    document.addEventListener('click', e => { if (!e.target.closest('.global-search-wrap,#globalSearchResults')) $('globalSearchResults').classList.add('hidden'); });
    window.addEventListener('resize', () => map && map.invalidateSize());
  }


  // ===== ZONES =====
  const ZONES = D.zones || [];
  const zoneById = id => ZONES.find(z => z.id === id) || ZONES[0];
  function zoneName(id) { const z = zoneById(id); return z ? z.short : 'Hyrule'; }
  let zoneLockUntil = 0;
  let lastZoom = null;
  let programmatic = false;

  function lockZones(ms) { zoneLockUntil = Date.now() + (ms || 1400); }
  function zonesLocked() { return Date.now() < zoneLockUntil || programmatic; }

  function clearMarkerLayers() {
    for (const [, mk] of markerLayers) map.removeLayer(mk);
    markerLayers.clear();
    for (const [, mk] of customLayers) map.removeLayer(mk);
    customLayers.clear();
  }

  function setOverlay(zone) {
    curH = zone.height; curW = zone.width;
    const bounds = L.latLngBounds([0, 0], [curH, curW]);
    if (overlay) map.removeLayer(overlay);
    overlay = L.imageOverlay(zone.url, bounds, { className: 'oot-map-image' }).addTo(map);
    map.setMaxBounds(bounds.pad(0.35));
  }

  function updateZoneSwitcher() {
    const z = zoneById(curZone);
    const btn = $('zoneSwitchBtn');
    if (btn) btn.querySelector('.zone-switch-name').textContent = z ? z.pill : 'Hyrule';
    document.querySelectorAll('[data-zone]').forEach(b => b.classList.toggle('active', b.dataset.zone === curZone));
    const back = $('hyruleBackBtn');
    if (back) back.classList.toggle('hidden', curZone === 'hyrule');
    document.body.classList.toggle('in-zone', curZone !== 'hyrule');
  }

  function switchZone(id, opts = {}) {
    const zone = zoneById(id);
    if (!zone) return;
    const prev = curZone;
    curZone = zone.id;
    lockZones(opts.cooldown || 1600);
    programmatic = true;
    clearMarkerLayers();
    setOverlay(zone);
    if (zone.id === 'hyrule') {
      if (opts.center) {
        map.setView(ll(opts.center[0], opts.center[1]), isPhone() ? -0.6 : -0.4, { animate: false });
      } else resetView(false);
    } else {
      resetView(false);
    }
    renderMarkers();
    updateLabels();
    updateZoneSwitcher();
    renderCustomPinsList();
    programmatic = false;
    lastZoom = map.getZoom();
    if (!opts.silent && zone.id !== 'hyrule') toast('Entered ' + zone.short + ' — zoom out or tap Hyrule to return');
    else if (!opts.silent && zone.id === 'hyrule' && prev !== 'hyrule') toast('Back to Hyrule Overworld');
    const menu = $('zoneMenu');
    if (menu) menu.classList.add('hidden');
  }

  function jumpToMarker(id) {
    const m = MMAP.get(id);
    if (!m) return;
    const z = m.zone || 'hyrule';
    if (z !== curZone) switchZone(z, { silent: true });
    highlight([m.id], m.name);
    openDetail(m.id, true);
    flyTo(m.x, m.y, z === 'hyrule' ? 0.4 : 0.2);
    if (isPhone()) setSidebarCollapsed(true);
  }

  function zoneAt(x, y) {
    let best = null, bestArea = Infinity;
    ZONES.forEach(z => {
      if (!z.bounds) return;
      const [x0, y0, x1, y1] = z.bounds;
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1) {
        const a = (x1 - x0) * (y1 - y0);
        if (a < bestArea) { best = z; bestArea = a; }
      }
    });
    return best;
  }

  function onZoomMaybeSwitch() {
    if (!map || zonesLocked()) { lastZoom = map ? map.getZoom() : lastZoom; return; }
    const z = map.getZoom();
    const prev = lastZoom == null ? z : lastZoom;
    lastZoom = z;
    if (curZone === 'hyrule') {
      const threshold = isPhone() ? -0.15 : 0.15;
      if (z >= threshold && z > prev + 0.01) {
        const c = px(map.getCenter());
        const hit = zoneAt(c.x, c.y);
        if (hit) switchZone(hit.id);
      }
    } else {
      const fit = map.getBoundsZoom(L.latLngBounds([0, 0], [curH, curW]), false);
      if (z <= fit - 0.35 && z < prev - 0.01) {
        const back = zoneById(curZone).back;
        switchZone('hyrule', { center: back, silent: false });
      }
    }
  }

  function buildZoneSwitcher() {
    const host = document.querySelector('.map-hud-top');
    if (!host || $('zoneSwitch')) return;
    const wrap = document.createElement('div');
    wrap.id = 'zoneSwitch';
    wrap.className = 'zone-switch';
    wrap.innerHTML = '<button type="button" id="hyruleBackBtn" class="hud-btn zone-back hidden" title="Back to Hyrule Map"><span class="zone-back-full">Hyrule Map</span><span class="zone-back-short">← Hyrule</span></button>' +
      '<button type="button" id="zoneSwitchBtn" class="hud-btn zone-switch-btn" aria-haspopup="true" aria-expanded="false" title="Switch zone map"><span class="zone-switch-name">Hyrule</span><span aria-hidden="true">▾</span></button>' +
      '<div id="zoneMenu" class="zone-menu hidden" role="menu"></div>';
    host.insertBefore(wrap, host.firstChild);
    $('zoneMenu').innerHTML = ZONES.map(z => '<button type="button" role="menuitem" data-zone="' + z.id + '" class="zone-menu-item' + (z.id === 'hyrule' ? ' active' : '') + '">' + esc(z.pill) + '<small>' + esc(z.name) + '</small></button>').join('');
    $('zoneSwitchBtn').onclick = e => {
      e.stopPropagation();
      const open = $('zoneMenu').classList.toggle('hidden') === false;
      $('zoneSwitchBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    $('hyruleBackBtn').onclick = () => {
      const back = zoneById(curZone).back;
      switchZone('hyrule', { center: back });
    };
    $('zoneMenu').onclick = e => {
      const b = e.target.closest('[data-zone]');
      if (!b) return;
      switchZone(b.dataset.zone);
    };
    document.addEventListener('click', e => { if (!e.target.closest('#zoneSwitch')) $('zoneMenu').classList.add('hidden'); });
  }

  function boot() {
    buildZoneSwitcher();
    initMap();
    renderLabels();
    updateZoneSwitcher();
    lastZoom = map.getZoom();
    wire();
    renderLayerList(); renderMarkers(); renderDirectory(); renderAreas(); renderGuides(); renderTracker(); renderCustomPinsList();
    if (isPhone()) setSidebarCollapsed(true); else setSidebarCollapsed(false);
    updateLabels();
    window.OOT_APP = { map: () => map, state: () => state, markers: MARKERS, zone: () => curZone, switchZone };
  }
  boot();
})();
