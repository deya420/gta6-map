(() => {
  'use strict';

  const STORAGE_KEY = 'gta6_leonida_map_v1';

  const LAYERS = [
    { id: 'haircut', label: 'Salons & Barbers', color: '#ff4f8b', icon: 'scissors', defaultOn: true },
    { id: 'clothing', label: 'Casual & Street', color: '#00d2ff', icon: 'shirt_street', defaultOn: true },
    { id: 'clothing-sportswear', label: 'Sportswear', color: '#22c55e', icon: 'shirt_sport', defaultOn: true },
    { id: 'clothing-formal', label: 'Formal & Luxury', color: '#eab308', icon: 'shirt_formal', defaultOn: true },
    { id: 'clothing-souvenir', label: 'Swimwear & Souvenir', color: '#14b8a6', icon: 'shirt_swim', defaultOn: false },
    { id: 'clothing-thrift', label: 'Thrift Stores', color: '#a855f7', icon: 'shirt_thrift', defaultOn: true },
    { id: 'footwear', label: 'Shoe Stores', color: '#f97316', icon: 'shoe', defaultOn: true },
    { id: 'style-magazine', label: 'Style Magazines', color: '#ec4899', icon: 'book', defaultOn: false },
    { id: 'clothing-unlock', label: 'Clothing Unlocks', color: '#fbbf24', icon: 'star', defaultOn: false },
    { id: 'tattoo', label: 'Tattoo Parlors', color: '#ef4444', icon: 'ink', defaultOn: false },
    { id: 'custom-pins', label: 'My Custom Pins', color: '#ffd166', icon: 'pin', defaultOn: true },
  ];

  const SVG_ICONS = {
    scissors: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></svg>',
    shirt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/></svg>',
    jersey: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></svg>',
    tie: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9 3h6l-1.5 4L16 17l-4 4-4-4 2.5-10L9 3Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l1.41 1.41M19.07 4.93l1.41 1.41"/></svg>',
    tag: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l7.59-7.59a1 1 0 0 0 0-1.41L12 2Z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>',
    shirt_street: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M8.6 2.6h6.8l6.1 2.9-1.9 4.6-2.1-.9V21H6.5V9.2l-2.1.9L2.5 5.5z"/><path fill="none" stroke="var(--pin-bg, #333)" stroke-width="1.3" stroke-linecap="round" d="M9.4 3.1c.3 1.7 1.3 2.6 2.6 2.6s2.3-.9 2.6-2.6"/><path stroke="var(--pin-bg, #333)" stroke-width="2.1" stroke-linecap="round" d="M8.2 17.6 15.6 9.4"/><rect x="13.6" y="15.2" width="2.4" height="2.4" rx=".4" fill="var(--pin-bg, #333)"/></svg>',
    shirt_sport: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M8.2 2.5h2.6c.2 1.6.6 2.6 1.2 2.6s1-1 1.2-2.6h2.6l.9 4.2c-.6.6-.9 1.6-.9 2.9l.7 11.9H7.5l.7-11.9c0-1.3-.3-2.3-.9-2.9z"/><path fill="var(--pin-bg, #333)" d="M10.8 2.5h2.4c-.2 1.6-.6 2.6-1.2 2.6s-1-1-1.2-2.6z"/><path fill="var(--pin-bg, #333)" d="M7.75 12.2h8.5l.12 2.3H7.63z"/><path fill="var(--pin-bg, #333)" d="M7.55 15.6h8.9l.06 1.1H7.49z"/></svg>',
    shirt_formal: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M8.5 2.6 12 4.4l3.5-1.8 5.4 2.6-1.6 4.7-1.8-.8V21H6.5V9.1l-1.8.8L3.1 5.2z"/><path fill="var(--pin-bg, #333)" d="M8.3 2.5 12 4.6l-1.4 3.3-2.9-3.6zM15.7 2.5 12 4.6l1.4 3.3 2.9-3.6z"/><path fill="var(--pin-bg, #333)" d="M11.1 6.6h1.8l.5 1.6-.6.9.9 6.2L12 17l-1.7-1.7.9-6.2-.6-.9z"/></svg>',
    shirt_swim: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M8.4 2.6 12 5.6l3.6-3 5.3 2.7-1.7 4.7-1.7-.8V21H6.5V9.2l-1.7.8L3.1 5.3z"/><path fill="var(--pin-bg, #333)" d="M8.2 2.5 12 5.7 9.3 8.4 6.9 4.2zM15.8 2.5 12 5.7l2.7 2.7 2.4-4.2z"/><path stroke="var(--pin-bg, #333)" stroke-width="1.1" stroke-linecap="round" d="M12 6.2v14.3"/><path fill="var(--pin-bg, #333)" d="M15.3 13.2c-.9-1.2-2-1.4-2.9-.8.8.1 1.6.5 2.1 1.2zm.2-.2c1.2-.5 2.2-.1 2.7.9-.8-.4-1.6-.4-2.4 0zm-.3-.4c-.2-1.3.4-2.2 1.5-2.5-.5.7-.6 1.5-.3 2.4zm-.2.3c-1-.8-1.2-1.9-.6-2.8.1.9.5 1.6 1.2 2.1z"/><path stroke="var(--pin-bg, #333)" stroke-width="1" stroke-linecap="round" d="M15.1 13.4c-.2 1.6-.1 3 .4 4.3"/></svg>',
    shirt_thrift: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M8.6 2.6h6.8l5.9 2.8-1.8 4.6-2-.9V21H6.5V9.1l-2 .9-1.8-4.6z"/><path fill="var(--pin-bg, #333)" d="M9.1 2.6h5.8c-.2 1.9-1.3 3-2.9 3s-2.7-1.1-2.9-3z"/><path fill="#fff" d="M10.3 2.6h3.4c-.1 1-.7 1.6-1.7 1.6s-1.6-.6-1.7-1.6z"/><path fill="var(--pin-bg, #333)" d="m3.55 7.55 2.35-1.05.75 1.9-2.35 1.05zM20.45 7.55 18.1 6.5l-.75 1.9 2.35 1.05z"/><rect x="13" y="12.2" width="3.4" height="3.4" rx=".7" fill="none" stroke="var(--pin-bg, #333)" stroke-width="1" stroke-dasharray="1.1 .8"/></svg>',
    shoe: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h18v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2Z" stroke="#09090d" stroke-width="4.2" paint-order="stroke"/><path d="M4 16 6 8l4 3 3-2 4 3.5c1.5 1 3 1.5 4 3.5" stroke="#09090d" stroke-width="4.2" paint-order="stroke"/><path d="M3 16h18v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2Z"/><path d="M4 16 6 8l4 3 3-2 4 3.5c1.5 1 3 1.5 4 3.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    ink: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2Z"/></svg>',
    home: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/></svg>',
    car: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 17h14M6 12l2-5h8l2 5M3 12h18v5H3v-5Z"/><circle cx="7" cy="17" r="1.5"/><circle cx="17" cy="17" r="1.5"/></svg>',
    money: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/></svg>',
    skull: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="11" r="7"/><circle cx="9.5" cy="10.5" r="1" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1" fill="currentColor"/><path d="M9 18v3M12 18v3M15 18v3"/></svg>',
  };

  const HANGER_BADGE = '<span class="pin-hanger" title="Dressing Room"><svg viewBox="0 0 24 24"><path d="M12 8.2V6.9a2 2 0 1 0-2-2" fill="none" stroke="#000" stroke-width="2.8" stroke-linecap="round"/><path d="M12 8.2 3.2 15.4c-.9.7-.4 2.1.8 2.1h16c1.2 0 1.7-1.4.8-2.1z" fill="none" stroke="#000" stroke-width="2.8" stroke-linejoin="round"/></svg></span>';

  let MARKERS = [];
  let HAIR_STYLES = [];
  let HAIR_COLORS = [];
  let CLOTHING_ITEMS = [];
  let CLOTHING_STORES = {};
  const MARKER_MAP = new Map();
  const LEAFLET_MARKERS = new Map();
  const CUSTOM_LEAFLET_MARKERS = new Map();

  const defaultState = {
    theme: 'day',
    favMarkers: [],
    savedHair: [],
    savedColors: [],
    favClothes: [],
    fits: [],
    customPins: [],
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch {
      return structuredClone(defaultState);
    }
  }
  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    updateBadges();
  }

  const activeLayers = new Set(LAYERS.filter(l => l.defaultOn).map(l => l.id));
  let favoritesOnly = false;
  let dropPinMode = false;
  let highlightedMarkerIds = new Set();
  let activeStoreSub = 'layers';
  let storeDirFilter = 'all';
  let activeHairSub = 'styles';
  let hairCharFilter = 'all';
  let hairTypeFilter = 'all';
  let activeClothesSub = 'all';
  let clothCharFilter = 'All';
  let clothCatFilter = 'All';
  let clothStoreFilter = 'All';
  let clothPageLimit = 40;
  let pendingPinCoords = null;
  let selectedPinColor = '#ff4f8b';
  let pendingFitItem = null;

  let map;
  let tileLayer;
  let lastCoords = { x: -1200, y: 600 };

  const $ = id => document.getElementById(id);
  const esc = s => String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  let toastTimer;
  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 2400);
  }
  function fmtPrice(min, max) {
    if (!min && !max) return 'Free / N/A';
    if (!max || min === max) return '$' + Number(min).toLocaleString();
    return '$' + Number(min).toLocaleString() + '–$' + Number(max).toLocaleString();
  }
  function layerMeta(cat) {
    return LAYERS.find(l => l.id === cat) || LAYERS[0];
  }

  // ===== INIT MAP =====
  function initMap() {
    const Mt = 16384;
    const qa = 32768 / (4 * Math.pow(2, 6));
    const J = (x, y) => L.latLng(y, x);
    const bounds = L.latLngBounds(
      J(34 * qa - Mt, Mt - (206 + 1) * qa),
      J((167 + 1) * qa - Mt - 1, Mt - 34 * qa)
    );

    const crs = L.extend({}, L.CRS.Simple, {
      transformation: new L.Transformation(1 / 32, 512, -1 / 32, 512)
    });

    map = L.map('map', {
      crs,
      minZoom: 0,
      maxZoom: 7,
      zoomControl: false,
      attributionControl: true,
      maxBounds: bounds.pad(0.25),
      maxBoundsViscosity: 0.85,
      preferCanvas: false,
    });

    // Zoom +/- in their own section on the right side (bottom-right, above the attribution bar)
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    map.attributionControl.setPrefix('');
    map.attributionControl.addAttribution(
      'Map tiles: <a href="https://gtadb.org" target="_blank" rel="noopener">gtadb.org</a> (CC BY 4.0) via GTABase · Data: GTABase, GTA6Custom, Viced.gg'
    );

    setMapTheme(state.theme || 'day', true);
    map.setView(J(-1100, 700), 2);

    const applyPinScale = () => {
      const z = map.getZoom();
      const el = $('map');
      el.classList.toggle('pins-mid', z >= 3 && z < 5);
      el.classList.toggle('pins-close', z >= 5);
      el.dataset.zoom = String(z);
    };
    map.on('zoom zoomend', applyPinScale);
    applyPinScale();

    map.on('mousemove', e => {
      lastCoords = { x: Number(e.latlng.lng.toFixed(1)), y: Number(e.latlng.lat.toFixed(1)) };
      $('coordsValue').innerHTML = 'X: ' + lastCoords.x.toFixed(1) + ' &nbsp; Y: ' + lastCoords.y.toFixed(1);
    });

    map.on('click', e => {
      if (dropPinMode) {
        openPinModal({ x: Number(e.latlng.lng.toFixed(1)), y: Number(e.latlng.lat.toFixed(1)) });
        setDropPinMode(false);
        return;
      }
      // Tap/click on the map closes the left panel in one go (even from a store detail view)
      if (!$('sidebar').classList.contains('collapsed')) setSidebarCollapsed(true);
    });

    map.on('contextmenu', e => {
      openPinModal({ x: Number(e.latlng.lng.toFixed(1)), y: Number(e.latlng.lat.toFixed(1)) });
    });
  }

  function setMapTheme(theme, skipSave) {
    state.theme = theme;
    if (!skipSave) saveState();
    const dir = theme === 'night' ? 'night' : 'day';
    const maxNative = 7; // zoom 6 & 7 tiles are bundled locally (GTABase/gtadb), so max zoom is native resolution
    $('map').classList.toggle('night-mode', theme === 'night');
    $('dayThemeBtn').classList.toggle('active', theme === 'day');
    $('nightThemeBtn').classList.toggle('active', theme === 'night');

    if (tileLayer) map.removeLayer(tileLayer);
    tileLayer = L.tileLayer(
      'tiles/' + dir + '/{z}/{z},{y},{x}.webp',
      {
        tileSize: 256,
        minZoom: 0,
        maxZoom: 7,
        maxNativeZoom: maxNative,
        noWrap: true,
        errorTileUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
      }
    ).addTo(map);
  }

  // ===== MARKER ICONS & RENDERING =====
  function makeMarkerIcon(cat, isFav, isPulsing, customColor, customIconName) {
    const meta = layerMeta(cat);
    const bg = customColor || meta.color;
    const svg = SVG_ICONS[customIconName || meta.icon] || SVG_ICONS.pin;
    const cls = 'gta-pin' + (isFav ? ' fav' : '') + (isPulsing ? ' pulse' : '');
    const star = isFav ? '<span class="fav-star">★</span>' : '';
    return L.divIcon({
      className: '',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      html: '<div class="gta-pin-wrap"><div class="' + cls + '" style="background:' + bg + ';--pin-bg:' + bg + '">' + svg + star + (arguments[5] ? HANGER_BADGE : '') + '</div><span class="pin-dot"></span></div>'
    });
  }

  function renderAllMarkers() {
    LEAFLET_MARKERS.forEach(lm => map.removeLayer(lm));
    LEAFLET_MARKERS.clear();

    const favSet = new Set(state.favMarkers);
    for (const m of MARKERS) {
      const isFav = favSet.has(m.id);
      const isHighlighted = highlightedMarkerIds.has(m.id);
      const show = isHighlighted || (activeLayers.has(m.category) && (!favoritesOnly || isFav));
      if (!show) continue;

      const meta = layerMeta(m.category);
      const typeLabel = m.category === 'haircut' ? (m.salonType || 'Salon') : meta.label;
      const lm = L.marker([m.y, m.x], {
        icon: makeMarkerIcon(m.category, isFav, isHighlighted, null, null, m.hasDressingRoom === true),
        zIndexOffset: isHighlighted ? 900 : (isFav ? 500 : (m.category === 'haircut' ? 300 : 100))
      });
      lm.bindTooltip(
        '<div style="font-weight:700">' + esc(m.name) + '</div><div style="font-size:10.5px;color:#98a2bf">' + esc(typeLabel) + (m.district ? ' · ' + esc(m.district) : '') + '</div>',
        { direction: 'top', offset: [0, -16], className: 'gta-tip' }
      );
      if (m.hasDressingRoom === true) lm.setTooltipContent('<div style="font-weight:700">' + esc(m.name) + '</div><div style="font-size:10.5px;color:#98a2bf">' + esc(typeLabel) + (m.district ? ' · ' + esc(m.district) : '') + '</div><div style="font-size:10.5px;color:#ffd166">🧥 Dressing Room</div>');
      lm.on('click', () => openMarkerDetail(m.id));
      lm.addTo(map);
      LEAFLET_MARKERS.set(m.id, lm);
    }
    renderCustomPinsOnMap();
  }

  function renderCustomPinsOnMap() {
    CUSTOM_LEAFLET_MARKERS.forEach(lm => map.removeLayer(lm));
    CUSTOM_LEAFLET_MARKERS.clear();
    if (!activeLayers.has('custom-pins')) return;

    for (const p of state.customPins) {
      const lm = L.marker([p.y, p.x], {
        icon: makeMarkerIcon('custom-pins', false, false, p.color || '#ff4f8b', p.icon || 'pin'),
        zIndexOffset: 700
      });
      lm.bindTooltip(
        '<div style="font-weight:700">' + esc(p.name) + '</div><div style="font-size:10.5px;color:#ffd166">Custom Pin · X: ' + p.x + ', Y: ' + p.y + '</div>',
        { direction: 'top', offset: [0, -16], className: 'gta-tip' }
      );
      lm.on('click', () => openCustomPinDetail(p.id));
      lm.addTo(map);
      CUSTOM_LEAFLET_MARKERS.set(p.id, lm);
    }
  }

  function flyToMarker(x, y, zoom = 5) {
    map.flyTo([y, x], Math.max(map.getZoom(), zoom), { duration: 0.55 });
  }

  function highlightMarkers(ids, label) {
    highlightedMarkerIds = new Set(ids);
    renderAllMarkers();
    if (ids.length) {
      $('highlightBannerText').textContent = label + ' (' + ids.length + ' location' + (ids.length > 1 ? 's' : '') + ')';
      $('highlightBanner').classList.remove('hidden');
      const pts = ids.map(id => MARKER_MAP.get(id)).filter(Boolean).map(m => [m.y, m.x]);
      if (pts.length === 1) flyToMarker(pts[0][1], pts[0][0], 5);
      else if (pts.length > 1) map.flyToBounds(L.latLngBounds(pts).pad(0.22), { maxZoom: 5, duration: 0.6 });
    } else {
      clearHighlight();
    }
  }

  function clearHighlight() {
    highlightedMarkerIds.clear();
    $('highlightBanner').classList.add('hidden');
    renderAllMarkers();
  }

  // ===== SIDEBAR COLLAPSE / EXPAND =====
  function setSidebarCollapsed(collapsed) {
    $('sidebar').classList.toggle('collapsed', collapsed);
    $('expandSidebarBtn').classList.toggle('visible', collapsed);
    setTimeout(() => map && map.invalidateSize(), 300);
  }

  // ===== LEFT PANEL DETAIL VIEW =====
  function openMarkerDetail(id) {
    const m = MARKER_MAP.get(id);
    if (!m) return;
    setSidebarCollapsed(false);
    flyToMarker(m.x, m.y, 4);

    const isFav = state.favMarkers.includes(m.id);
    const meta = layerMeta(m.category);
    const heroImg = m.imageFull || m.image;

    let extraHtml = '';
    if (m.category === 'haircut') extraHtml = buildSalonDrawerSection(m);
    else if ((m.category.startsWith('clothing') && m.category !== 'clothing-unlock') || m.category === 'footwear') extraHtml = buildClothingStoreDrawerSection(m);
    if (m.category === 'style-magazine' || m.category === 'clothing-unlock' || UNLOCKS_BY_MARKER.has(m.id)) extraHtml += buildUnlockMarkerDrawerSection(m);

    $('drawerContent').innerHTML =
      '<div class="drawer-hero">' +
        (heroImg ? '<img src="' + esc(heroImg) + '" alt="' + esc(m.name) + '" onerror="this.hidden=true">' : '') +
        '<div class="drawer-hero-grad"></div>' +
        '<div class="drawer-hero-badges">' +
          '<span class="tag" style="background:' + meta.color + ';color:#fff">' + esc(m.salonType || meta.label) + '</span>' +
          (m.ultimate ? '<span class="tag gold">Ultimate Edition</span>' : '') +
          (m.makeup ? '<span class="tag lucia">Makeup</span>' : '') +
          (m.nails ? '<span class="tag both">Nails</span>' : '') +
          (m.hasDressingRoom === true ? '<span class="tag dressing">🧥 Dressing Room</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="drawer-body">' +
        '<div class="drawer-title">' + esc(m.name) + '</div>' +
        '<div class="drawer-subtitle"><span>' + esc(m.district || 'Leonida') + (m.county ? ' · ' + esc(m.county) + ' County' : '') + '</span></div>' +
        (m.description ? '<p class="drawer-desc">' + esc(m.description) + '</p>' : '') +
        (m.hasDressingRoom === true ? '<div class="dressing-note">🧥 <b>Dressing Room</b> — this store has a dressing / changing room where you can change outfits.</div>' : '') +
        '<div class="drawer-actions">' +
          '<button id="drawerFavBtn" class="fav-toggle-btn ' + (isFav ? 'active' : '') + '">' + (isFav ? '★ Favorited' : '☆ Favorite Place') + '</button>' +
          '<button id="drawerCoordsBtn" class="coords-chip" title="Copy coordinates">X: ' + m.x + ', Y: ' + m.y + '</button>' +
        '</div>' +
        extraHtml +
      '</div>';

    $('detailDrawer').classList.remove('hidden');

    $('drawerFavBtn').onclick = () => { toggleFavMarker(m.id); openMarkerDetail(m.id); };
    $('drawerCoordsBtn').onclick = () => {
      navigator.clipboard?.writeText('X: ' + m.x + ', Y: ' + m.y).catch(() => {});
      showToast('Copied X: ' + m.x + ', Y: ' + m.y);
    };

    if (m.category === 'haircut') wireSalonDrawerEvents(m);
    if ((m.category.startsWith('clothing') && m.category !== 'clothing-unlock') || m.category === 'footwear') wireStoreDrawerEvents(m);
    wireUnlockMarkerDrawer(m);
  }

  function buildSalonDrawerSection(salon) {
    const styles = HAIR_STYLES.filter(s => s.salons.length === 0 || s.salons.includes(salon.name));
    const colors = HAIR_COLORS.filter(c => c.salon === 'Every salon' || c.salon === salon.name);
    return (
      '<div class="divider"></div>' +
      '<div class="sub-tabs" id="drawerSalonTabs">' +
        '<button class="sub-tab active" data-dsub="styles">Hairstyles (' + styles.length + ')</button>' +
        '<button class="sub-tab" data-dsub="colors">Hair Colors (' + colors.length + ')</button>' +
        '<button class="sub-tab" data-dsub="magazines">📖 Magazines (' + MAG_STYLES.length + ')</button>' +
      '</div>' +
      '<button class="mag-section-link" data-salon-mag-link="1"><span>📖 Style Magazines (Unlockable Styles) — ' + MAG_STYLES.length + ' looks unlocked by scanning magazines</span><span>›</span></button>' +
      '<div id="drawerSalonFilter" class="filter-bar">' +
        '<input id="drawerHairSearch" type="search" placeholder="Filter styles at ' + esc(salon.name) + '..." />' +
        '<div class="chip-row" id="drawerHairChar">' +
          '<button class="chip active" data-val="all">All</button>' +
          '<button class="chip" data-val="jason">Jason</button>' +
          '<button class="chip" data-val="lucia">Lucia</button>' +
        '</div>' +
      '</div>' +
      '<div id="drawerSalonList" class="card-list"></div>'
    );
  }

  function wireSalonDrawerEvents(salon) {
    let dsub = 'styles';
    let charF = 'all';
    let q = '';

    const magLink = $('detailDrawer').querySelector('[data-salon-mag-link]');
    if (magLink) magLink.onclick = () => { dsub = 'magazines'; syncSalonTabs(); renderList(); };
    const syncSalonTabs = () => {
      $('drawerSalonTabs').querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('active', b.dataset.dsub === dsub));
      $('drawerHairChar').classList.toggle('hidden', dsub === 'colors');
      $('drawerHairSearch').placeholder = dsub === 'magazines' ? 'Search magazine styles or locations...' : 'Filter styles at ' + salon.name + '...';
      if (magLink) magLink.classList.toggle('hidden', dsub === 'magazines');
    };

    const renderList = () => {
      const box = $('drawerSalonList');
      if (dsub === 'magazines') {
        box.innerHTML = MAG_INTRO + magFilterChipsHtml('drawerMagChips') + renderMagazineListHtml(charF, q, true);
        wireMagFilterChips(box, renderList);
        wireJumpButtons(box);
      } else if (dsub === 'styles') {
        const list = HAIR_STYLES.filter(s => {
          const sold = s.salons.length === 0 || s.salons.includes(salon.name);
          if (!sold) return false;
          if (charF !== 'all' && s.character !== charF) return false;
          if (q && !s.name.toLowerCase().includes(q)) return false;
          return true;
        });
        list.sort((a, b) => (b.thumb ? 1 : 0) - (a.thumb ? 1 : 0) || (a.type === 'standard' ? 1 : 0) - (b.type === 'standard' ? 1 : 0));
        box.innerHTML = list.length ? list.map(s => {
          const saved = state.savedHair.includes(s.id);
          return (
            '<div class="item-card"><div class="item-card-top">' +
              (s.thumb ? '<span class="hair-thumb-frame" data-lightbox="' + esc(s.thumb) + '" data-lb-title="' + esc(s.name) + '" data-lb-kind="hair" title="Click to zoom in"><img class="hair-thumb" src="' + esc(s.thumb) + '" alt="' + esc(s.name) + '" loading="lazy" onerror="this.parentNode.hidden=true"></span>' : '') +
              '<div class="item-info">' +
                '<div class="item-title">' + esc(s.name) + '</div>' +
                '<div class="item-sub"><span class="tag ' + s.character + '">' + s.character + '</span><span class="tag">' + s.type + '</span><span class="price-tag">$' + s.price + '</span></div>' +
              '</div>' +
              '<button class="heart-btn ' + (saved ? 'active' : '') + '" data-save-hair="' + s.id + '" title="Favorite hairstyle">' + (saved ? '♥' : '♡') + '</button>' +
            '</div></div>'
          );
        }).join('') : '<div class="empty-state">No hairstyles match that filter.</div>';
      } else {
        const list = HAIR_COLORS.filter(c => {
          const sold = c.salon === 'Every salon' || c.salon === salon.name;
          if (!sold) return false;
          if (q && !c.name.toLowerCase().includes(q)) return false;
          return true;
        });
        box.innerHTML = list.map(c => {
          const saved = state.savedColors.includes(c.id);
          return (
            '<div class="item-card"><div class="item-card-top">' +
              '<div class="color-swatch-lg" style="background:' + c.swatch + '"></div>' +
              '<div class="item-info">' +
                '<div class="item-title">' + esc(c.name) + '</div>' +
                '<div class="item-sub"><span class="tag ' + c.character.toLowerCase() + '">' + c.character + '</span><span class="price-tag">$' + c.price + '</span><span>' + (c.salon === 'Every salon' ? 'Standard' : 'Salon Exclusive') + '</span></div>' +
              '</div>' +
              '<button class="heart-btn ' + (saved ? 'active' : '') + '" data-save-color="' + c.id + '" title="Favorite hair color">' + (saved ? '♥' : '♡') + '</button>' +
            '</div></div>'
          );
        }).join('');
      }

      box.querySelectorAll('[data-save-hair]').forEach(btn => {
        btn.onclick = () => { toggleSavedHair(btn.dataset.saveHair); renderList(); renderHairPanel(); };
      });
      box.querySelectorAll('[data-save-color]').forEach(btn => {
        btn.onclick = () => { toggleSavedColor(btn.dataset.saveColor); renderList(); renderHairPanel(); };
      });
    };

    $('drawerSalonTabs').querySelectorAll('.sub-tab').forEach(btn => {
      btn.onclick = () => {
        dsub = btn.dataset.dsub;
        syncSalonTabs();
        renderList();
      };
    });
    $('drawerHairSearch').oninput = e => { q = e.target.value.trim().toLowerCase(); renderList(); };
    $('drawerHairChar').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        charF = btn.dataset.val;
        $('drawerHairChar').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderList();
      };
    });
    renderList();
  }

  function buildClothingStoreDrawerSection(store) {
    const slug = store.brandSlug;
    const stock = slug ? CLOTHING_ITEMS.filter(it => it.stores.includes(slug)) : [];
    if (!stock.length) {
      return '<div class="divider"></div><div class="empty-state">Local souvenir kiosk — carries standard Vice City beachwear &amp; tees. Browse the <strong>Clothes</strong> tab for the full 986-item catalog.</div>';
    }
    const cats = ['All', ...new Set(stock.map(i => i.category))];
    return (
      '<div class="divider"></div>' +
      '<div class="panel-row-between"><span class="section-label">In Stock (' + stock.length + ' items)</span></div>' +
      '<div class="filter-bar">' +
        '<input id="drawerClothSearch" type="search" placeholder="Search ' + esc(store.brand || store.name) + ' stock..." />' +
        '<div class="chip-row scrollable" id="drawerClothCats">' +
          cats.map((c, idx) => '<button class="chip ' + (idx === 0 ? 'active' : '') + '" data-val="' + esc(c) + '">' + esc(c) + '</button>').join('') +
        '</div>' +
      '</div>' +
      '<div id="drawerClothGrid" class="clothing-grid"></div>'
    );
  }

  function wireStoreDrawerEvents(store) {
    const slug = store.brandSlug;
    if (!slug) return;
    const stock = CLOTHING_ITEMS.filter(it => it.stores.includes(slug));
    if (!stock.length) return;
    let catF = 'All';
    let q = '';
    const storeUnlocks = UNLOCKS_BY_MARKER.get(store.id) || [];
    const isS305 = !!(STOCK305 && store.id === STOCK305.markerId);
    if (storeUnlocks.length || isS305) {
      const chipBox = $('drawerClothCats');
      const b = document.createElement('button');
      b.className = 'chip chip-unlock';
      b.dataset.val = '__unlocks__';
      b.textContent = '🔒 Unlockables';
      chipBox.appendChild(b);
    }

    const renderStock = () => {
      const grid = $('drawerClothGrid');
      if (catF === '__unlocks__') {
        const excl = isS305 ? stock.filter(isStock305Exclusive).filter(it => !q || it.name.toLowerCase().includes(q)) : [];
        const wu = storeUnlocks.filter(u => !q || u.name.toLowerCase().includes(q) || u.how.toLowerCase().includes(q));
        grid.innerHTML =
          (wu.length ? '<div class="unlock-list-full">' + wu.map(renderClothUnlockCard).join('') + '</div>' : '') +
          (isS305 ? '<div class="unlock-group-title">⭐ Stock 305 exclusives — 🔒 Unlock Required (Ultimate Edition) (' + excl.length + ')</div>' +
            '<div class="unlock-list-full"><div class="unlock-intro cloth">' + esc(STOCK305.how) + ' Items also sold at other stores are not marked.</div></div>' +
            excl.map(it => renderStock305UnlockCard(it, true)).join('') : '') +
          (!wu.length && !excl.length ? '<div class="empty-state" style="grid-column:1/-1">No unlockables match.</div>' : '');
        wireClothCardButtons(grid, renderStock);
        wireJumpButtons(grid);
        return;
      }
      const filtered = stock.filter(it => {
        if (catF !== 'All' && it.category !== catF) return false;
        if (q && !it.name.toLowerCase().includes(q)) return false;
        return true;
      });
      grid.innerHTML = filtered.slice(0, 60).map(it => renderClothCardHtml(it, true)).join('')
        || '<div class="empty-state" style="grid-column:1/-1">No items match.</div>';
      wireClothCardButtons(grid, renderStock);
      wireJumpButtons(grid);
    };

    $('drawerClothSearch').oninput = e => { q = e.target.value.trim().toLowerCase(); renderStock(); };
    $('drawerClothCats').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        catF = btn.dataset.val;
        $('drawerClothCats').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderStock();
      };
    });
    renderStock();
  }

  function openCustomPinDetail(pinId) {
    const p = state.customPins.find(x => x.id === pinId);
    if (!p) return;
    setSidebarCollapsed(false);
    flyToMarker(p.x, p.y, 5);

    $('drawerContent').innerHTML =
      '<div class="drawer-hero" style="height:120px;background:linear-gradient(135deg,' + (p.color || '#ff4f8b') + '44,#0e1428)">' +
        '<div class="drawer-hero-grad"></div>' +
        '<div class="drawer-hero-badges"><span class="tag" style="background:' + (p.color || '#ff4f8b') + ';color:#fff">Custom Pin</span></div>' +
      '</div>' +
      '<div class="drawer-body">' +
        '<div class="drawer-title">' + esc(p.name) + '</div>' +
        '<div class="drawer-subtitle"><button id="drawerCoordsBtn" class="coords-chip">X: ' + p.x + ', Y: ' + p.y + '</button></div>' +
        '<p class="drawer-desc">' + (p.notes ? esc(p.notes) : '<em>No notes added yet.</em>') + '</p>' +
        '<div class="drawer-actions">' +
          '<button id="drawerEditPinBtn" class="btn-secondary" style="flex:1">Edit Pin</button>' +
          '<button id="drawerDeletePinBtn" class="sm-btn danger" style="padding:9px 14px">Delete</button>' +
        '</div>' +
      '</div>';

    $('detailDrawer').classList.remove('hidden');
    $('drawerCoordsBtn').onclick = () => {
      navigator.clipboard?.writeText('X: ' + p.x + ', Y: ' + p.y).catch(() => {});
      showToast('Copied X: ' + p.x + ', Y: ' + p.y);
    };
    $('drawerEditPinBtn').onclick = () => openPinModal({ x: p.x, y: p.y }, p);
    $('drawerDeletePinBtn').onclick = () => {
      state.customPins = state.customPins.filter(x => x.id !== p.id);
      saveState();
      closeDetailDrawer();
      renderCustomPinsOnMap();
      renderCustomPinsList();
      renderLayerList();
      showToast('Pin deleted');
    };
  }

  function closeDetailDrawer() {
    $('detailDrawer').classList.add('hidden');
  }

  // ===== FAVORITES =====
  function toggleFavMarker(id) {
    const idx = state.favMarkers.indexOf(id);
    if (idx === -1) { state.favMarkers.push(id); showToast('Added to Favorites ★'); }
    else { state.favMarkers.splice(idx, 1); showToast('Removed from Favorites'); }
    saveState();
    renderAllMarkers();
    renderStoresDirectory();
  }
  function toggleSavedHair(id) {
    const idx = state.savedHair.indexOf(id);
    if (idx === -1) { state.savedHair.push(id); showToast('Saved to Hair Favorites ♥'); }
    else { state.savedHair.splice(idx, 1); showToast('Removed from Hair Favorites'); }
    saveState();
  }
  function toggleSavedColor(id) {
    const idx = state.savedColors.indexOf(id);
    if (idx === -1) { state.savedColors.push(id); showToast('Saved Hair Color ♥'); }
    else { state.savedColors.splice(idx, 1); showToast('Removed Hair Color'); }
    saveState();
  }
  function toggleFavCloth(id) {
    const idx = state.favClothes.indexOf(id);
    if (idx === -1) { state.favClothes.push(id); showToast('Favorited clothing item ♥'); }
    else { state.favClothes.splice(idx, 1); showToast('Removed from Favorite Clothes'); }
    saveState();
  }

  // ===== STORES & LAYERS =====
  function renderLayerList() {
    const counts = {};
    for (const m of MARKERS) counts[m.category] = (counts[m.category] || 0) + 1;
    counts['custom-pins'] = state.customPins.length;

    $('layerList').innerHTML = LAYERS.map(l => {
      const on = activeLayers.has(l.id);
      return (
        '<div class="layer-item ' + (on ? '' : 'off') + '" data-layer="' + l.id + '">' +
          '<div class="layer-dot" style="background:' + l.color + ';--pin-bg:' + l.color + '">' + SVG_ICONS[l.icon] + '</div>' +
          '<span class="layer-name">' + l.label + '</span>' +
          '<span class="layer-cnt">' + (counts[l.id] || 0) + '</span>' +
        '</div>'
      );
    }).join('');

    $('layerList').querySelectorAll('.layer-item').forEach(el => {
      el.onclick = () => {
        const lid = el.dataset.layer;
        if (activeLayers.has(lid)) activeLayers.delete(lid);
        else activeLayers.add(lid);
        renderLayerList();
        renderAllMarkers();
      };
    });
  }

  function renderStoresDirectory() {
    const favSet = new Set(state.favMarkers);
    const q = ($('storeDirSearch')?.value || '').trim().toLowerCase();
    const list = MARKERS.filter(m => {
      if (m.category === 'style-magazine' || m.category === 'tattoo' || m.category === 'clothing-unlock') return false;
      if (activeStoreSub === 'favStores' && !favSet.has(m.id)) return false;
      if (storeDirFilter === 'haircut' && m.category !== 'haircut') return false;
      if (storeDirFilter === 'clothing' && !m.category.startsWith('clothing')) return false;
      if (storeDirFilter === 'footwear' && m.category !== 'footwear') return false;
      if (q && !(m.name.toLowerCase().includes(q) || (m.district || '').toLowerCase().includes(q))) return false;
      return true;
    });

    const box = $('storesDirectoryList');
    if (!box) return;
    box.innerHTML = list.length ? list.map(m => {
      const isFav = favSet.has(m.id);
      const meta = layerMeta(m.category);
      return (
        '<div class="item-card" style="cursor:pointer" data-open-marker="' + m.id + '">' +
          '<div class="item-card-top">' +
            (m.image ? '<img class="hair-thumb" src="' + esc(m.image) + '" alt="' + esc(m.name) + '" loading="lazy" onerror="this.hidden=true">' : '<div class="layer-dot" style="background:' + meta.color + ';--pin-bg:' + meta.color + '">' + SVG_ICONS[meta.icon] + '</div>') +
            '<div class="item-info">' +
              '<div class="item-title">' + esc(m.name) + '</div>' +
              '<div class="item-sub"><span class="tag" style="background:' + meta.color + '28;color:' + meta.color + '">' + esc(m.salonType || meta.label) + '</span><span>' + esc(m.district || 'Leonida') + '</span></div>' +
            '</div>' +
            '<button class="heart-btn ' + (isFav ? 'active' : '') + '" data-fav-store="' + m.id + '" title="Favorite">' + (isFav ? '★' : '☆') + '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('') : '<div class="empty-state">' + (activeStoreSub === 'favStores' ? 'No favorite stores yet — tap ☆ on any salon or store!' : 'No stores match.') + '</div>';

    box.querySelectorAll('[data-open-marker]').forEach(el => {
      el.onclick = e => {
        if (e.target.closest('[data-fav-store]')) return;
        openMarkerDetail(el.dataset.openMarker);
      };
    });
    box.querySelectorAll('[data-fav-store]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); toggleFavMarker(btn.dataset.favStore); };
    });
  }

  // ===== HAIR PANEL =====
  function renderHairPanel() {
    const q = ($('hairSearch').value || '').trim().toLowerCase();
    const box = $('hairList');
    $('hairCharChips').classList.toggle('hidden', activeHairSub === 'colors' || activeHairSub === 'magazines');
    $('hairTypeChips').classList.toggle('hidden', activeHairSub !== 'styles');

    if (activeHairSub === 'magazines') {
      box.innerHTML = MAG_INTRO + magFilterChipsHtml('hairMagChips') + renderMagazineListHtml(hairCharFilter, q, false);
      wireMagFilterChips(box, renderHairPanel);
      wireJumpButtons(box);
    } else if (activeHairSub === 'styles' || activeHairSub === 'saved') {
      const styles = HAIR_STYLES.filter(s => {
        if (activeHairSub === 'saved' && !state.savedHair.includes(s.id)) return false;
        if (hairCharFilter !== 'all' && s.character !== hairCharFilter) return false;
        if (activeHairSub === 'styles' && hairTypeFilter !== 'all' && s.type !== hairTypeFilter) return false;
        if (q && !(s.name.toLowerCase().includes(q) || s.salons.join(' ').toLowerCase().includes(q))) return false;
        return true;
      });

      let colorHtml = '';
      if (activeHairSub === 'saved') {
        colorHtml = HAIR_COLORS.filter(c => state.savedColors.includes(c.id)).map(renderHairColorCard).join('');
      }

      const styleHtml = styles.map(s => {
        const saved = state.savedHair.includes(s.id);
        const whereText = s.salons.length ? s.salons.join(', ') : 'Every salon (18)';
        return (
          '<div class="item-card">' +
            '<div class="item-card-top">' +
              (s.thumb ? '<span class="hair-thumb-frame" data-lightbox="' + esc(s.thumb) + '" data-lb-title="' + esc(s.name) + '" data-lb-kind="hair" title="Click to zoom in"><img class="hair-thumb" src="' + esc(s.thumb) + '" alt="' + esc(s.name) + '" loading="lazy" onerror="this.parentNode.hidden=true"></span>' : '') +
              '<div class="item-info">' +
                '<div class="item-title">' + esc(s.name) + '</div>' +
                '<div class="item-sub"><span class="tag ' + s.character + '">' + s.character + '</span><span class="tag">' + s.type + '</span><span class="price-tag">$' + s.price + '</span></div>' +
                '<div class="item-sub" style="margin-top:4px">' + esc(whereText) + '</div>' +
              '</div>' +
              '<button class="heart-btn ' + (saved ? 'active' : '') + '" data-save-hair="' + s.id + '">' + (saved ? '♥' : '♡') + '</button>' +
            '</div>' +
            '<div class="item-actions"><button class="sm-btn primary" data-locate-hair="' + s.id + '">Show on Map</button></div>' +
          '</div>'
        );
      }).join('');

      box.innerHTML = (colorHtml + styleHtml) || '<div class="empty-state">No hairstyles found. Tap ♡ on any hairstyle or color to favorite it.</div>';
    } else {
      const cols = HAIR_COLORS.filter(c => !q || c.name.toLowerCase().includes(q) || c.salon.toLowerCase().includes(q));
      box.innerHTML = cols.map(renderHairColorCard).join('');
    }

    box.querySelectorAll('[data-save-hair]').forEach(btn => {
      btn.onclick = () => { toggleSavedHair(btn.dataset.saveHair); renderHairPanel(); };
    });
    box.querySelectorAll('[data-save-color]').forEach(btn => {
      btn.onclick = () => { toggleSavedColor(btn.dataset.saveColor); renderHairPanel(); };
    });
    box.querySelectorAll('[data-locate-hair]').forEach(btn => {
      btn.onclick = () => {
        const s = HAIR_STYLES.find(x => x.id === btn.dataset.locateHair);
        if (!s) return;
        const salonIds = MARKERS.filter(m => m.category === 'haircut' && (s.salons.length === 0 || s.salons.includes(m.name))).map(m => m.id);
        highlightMarkers(salonIds, s.name);
      };
    });
    box.querySelectorAll('[data-locate-color]').forEach(btn => {
      btn.onclick = () => {
        const c = HAIR_COLORS.find(x => x.id === btn.dataset.locateColor);
        if (!c) return;
        const salonIds = MARKERS.filter(m => m.category === 'haircut' && (c.salon === 'Every salon' || m.name === c.salon)).map(m => m.id);
        highlightMarkers(salonIds, c.name);
      };
    });
  }

  function renderHairColorCard(c) {
    const saved = state.savedColors.includes(c.id);
    return (
      '<div class="item-card">' +
        '<div class="item-card-top">' +
          '<div class="color-swatch-lg" style="background:' + c.swatch + '"></div>' +
          '<div class="item-info">' +
            '<div class="item-title">' + esc(c.name) + '</div>' +
            '<div class="item-sub"><span class="tag ' + c.character.toLowerCase() + '">' + c.character + '</span><span class="price-tag">$' + c.price + '</span><span>' + esc(c.salon) + '</span></div>' +
          '</div>' +
          '<button class="heart-btn ' + (saved ? 'active' : '') + '" data-save-color="' + c.id + '">' + (saved ? '♥' : '♡') + '</button>' +
        '</div>' +
        '<div class="item-actions"><button class="sm-btn primary" data-locate-color="' + c.id + '">Show Salon on Map</button></div>' +
      '</div>'
    );
  }

  // ===== CLOTHES CATALOG =====
  function renderClothCardHtml(it, compactStoreMode) {
    const isFav = state.favClothes.includes(it.id);
    const storeNames = it.stores.map(s => CLOTHING_STORES[s] || s);
    return (
      '<div class="cloth-card">' +
        '<div class="cloth-img-wrap">' +
          '<img src="' + esc(it.thumb) + '" alt="' + esc(it.name) + '" loading="lazy" data-lightbox="' + esc(it.img || it.thumb) + '" data-lb-title="' + esc(it.name) + '" data-lb-kind="cloth" title="Click to zoom in" />' +
          '<span class="cloth-cat-badge">' + esc(it.category) + '</span>' +
          (isStock305Exclusive(it) ? '<span class="cloth-unlock-badge" title="Only sold at Stock 305 (Ultimate Edition)">🔒 ⭐ Ultimate</span>' : '') +
          '<button class="cloth-fav-corner ' + (isFav ? 'active' : '') + '" data-fav-cloth="' + esc(it.id) + '" title="Favorite item">' + (isFav ? '♥' : '♡') + '</button>' +
        '</div>' +
        '<div class="cloth-body">' +
          '<div class="cloth-name">' + esc(it.name) + '</div>' +
          '<div class="cloth-meta"><span class="price-tag">' + fmtPrice(it.minPrice, it.maxPrice) + '</span><span>' + (it.colors > 1 ? it.colors + ' colors' : it.character) + '</span></div>' +
          (!compactStoreMode ? '<div style="font-size:10.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(storeNames.slice(0, 2).join(', ')) + '</div>' : '') +
          (isStock305Exclusive(it) ? '<div class="cloth-unlock-note">🔒 Unlock Required · ⭐ Only at Stock 305 (Ultimate Edition)</div>' : '') +
          '<div class="cloth-actions">' +
            '<button class="sm-btn primary" data-add-fit="' + esc(it.id) + '">+ Outfit</button>' +
            (!compactStoreMode ? '<button class="sm-btn' + (isStock305Exclusive(it) ? ' unlock-jump" data-jump-marker="clothing-001' : '" data-find-cloth="' + esc(it.id)) + '">' + (isStock305Exclusive(it) ? '📍 Find on Map' : 'Map') + '</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function wireClothCardButtons(container, onFavChange) {
    container.querySelectorAll('[data-fav-cloth]').forEach(btn => {
      btn.onclick = () => {
        toggleFavCloth(btn.dataset.favCloth);
        if (onFavChange) onFavChange();
        renderClothingCatalog();
      };
    });
    container.querySelectorAll('[data-add-fit]').forEach(btn => {
      btn.onclick = () => {
        const it = CLOTHING_ITEMS.find(x => x.id === btn.dataset.addFit);
        if (it) openFitPicker(it);
      };
    });
    container.querySelectorAll('[data-find-cloth]').forEach(btn => {
      btn.onclick = () => {
        const it = CLOTHING_ITEMS.find(x => x.id === btn.dataset.findCloth);
        if (!it) return;
        const ids = MARKERS.filter(m => m.brandSlug && it.stores.includes(m.brandSlug)).map(m => m.id);
        highlightMarkers(ids, it.name);
      };
    });
  }

  function renderClothingCatalog() {
    if (clothCatFilter === '__unlocks__') { renderUnlockablesCatalog(); return; }
    const q = ($('clothSearch').value || '').trim().toLowerCase();
    const filtered = CLOTHING_ITEMS.filter(it => {
      if (activeClothesSub === 'favs' && !state.favClothes.includes(it.id)) return false;
      if (clothCharFilter !== 'All' && it.character !== 'Both' && it.character !== clothCharFilter) return false;
      if (clothCatFilter !== 'All' && it.category !== clothCatFilter) return false;
      if (clothStoreFilter !== 'All' && !it.stores.includes(clothStoreFilter)) return false;
      if (q && !(it.name.toLowerCase().includes(q) || it.category.toLowerCase().includes(q))) return false;
      return true;
    });

    $('catalogStatus').textContent = 'Showing ' + Math.min(filtered.length, clothPageLimit) + ' of ' + filtered.length + ' real GTA 6 items';
    const grid = $('clothingGrid');
    grid.innerHTML = filtered.slice(0, clothPageLimit).map(it => renderClothCardHtml(it, false)).join('')
      || '<div class="empty-state" style="grid-column:1/-1">' + (activeClothesSub === 'favs' ? 'No favorited clothes yet — tap ♡ on any clothing item!' : 'No clothing items match.') + '</div>';
    $('loadMoreClothBtn').classList.toggle('hidden', filtered.length <= clothPageLimit);
    wireClothCardButtons(grid);
    wireJumpButtons(grid);
  }

  // ===== OUTFITS (SAVED FITS + PRICE PLANNER) =====
  function createFit(name, character = 'Both') {
    const fit = {
      id: 'fit-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: name.trim() || 'Untitled Outfit',
      character,
      pieces: []
    };
    state.fits.unshift(fit);
    saveState();
    renderFitsList();
    return fit;
  }

  function addPieceToFit(fitId, piece) {
    const fit = state.fits.find(f => f.id === fitId);
    if (!fit) return;
    fit.pieces.push(piece);
    saveState();
    renderFitsList();
  }

  function renderFitsList() {
    const box = $('savedFitsList');
    if (!state.fits.length) {
      box.innerHTML = '<div class="empty-state">No outfits planned yet! Create one above (like <strong>"Ocean Beach Drip"</strong>), add clothes from any store, and edit prices to budget your total cost.</div>';
      return;
    }

    box.innerHTML = state.fits.map(fit => {
      const total = fit.pieces.reduce((sum, p) => sum + (Number(p.price) || 0), 0);
      return (
        '<div class="fit-card" data-fit-card="' + fit.id + '">' +
          '<div class="fit-header">' +
            '<div>' +
              '<div class="fit-title">' + esc(fit.name) + '</div>' +
              '<div class="item-sub" style="margin-top:2px"><span class="tag ' + fit.character.toLowerCase() + '">' + esc(fit.character) + '</span><span>' + fit.pieces.length + ' piece' + (fit.pieces.length === 1 ? '' : 's') + '</span></div>' +
            '</div>' +
            '<span class="fit-total-badge">Total: $' + total.toLocaleString() + '</span>' +
          '</div>' +
          (fit.pieces.length ? (
            '<div class="fit-thumbs">' +
              fit.pieces.map((p, idx) => (
                '<div class="fit-piece">' +
                  '<button class="fit-piece-del" data-del-piece="' + fit.id + '|' + idx + '" title="Remove">&times;</button>' +
                  (p.thumb ? '<img src="' + esc(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy">' : '<div class="fit-piece-placeholder">👕</div>') +
                  '<div class="fit-piece-name" title="' + esc(p.name) + '">' + esc(p.name) + '</div>' +
                  '<div class="fit-piece-price-wrap" title="Click to edit price"><span>$</span><input type="number" min="0" step="1" class="fit-price-input" data-edit-price="' + fit.id + '|' + idx + '" value="' + (Number(p.price) || 0) + '" aria-label="Price for ' + esc(p.name) + '" /></div>' +
                  (p.stores && p.stores.length ? '<button class="fit-piece-store" data-locate-piece="' + esc(p.stores.join(',')) + '|' + esc(p.name) + '">Find Store</button>' : '') +
                '</div>'
              )).join('') +
            '</div>'
          ) : '<div class="empty-state" style="padding:12px;margin-bottom:8px">No pieces yet — add from Clothes or add a custom item below.</div>') +
          '<form class="fit-custom-add" data-custom-form="' + fit.id + '">' +
            '<input type="text" name="cname" placeholder="+ Custom piece (e.g. Gold Chain)" required maxlength="40" />' +
            '<input type="number" name="cprice" placeholder="$ Price" min="0" step="1" required />' +
            '<button type="submit" class="sm-btn primary">Add</button>' +
          '</form>' +
          '<div class="fit-footer" style="margin-top:8px">' +
            '<button class="sm-btn" data-browse-for-fit="1">+ Browse Clothes</button>' +
            '<button class="sm-btn danger" data-del-fit="' + fit.id + '">Delete Outfit</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    box.querySelectorAll('[data-del-piece]').forEach(btn => {
      btn.onclick = () => {
        const [fid, idx] = btn.dataset.delPiece.split('|');
        const f = state.fits.find(x => x.id === fid);
        if (f) { f.pieces.splice(Number(idx), 1); saveState(); renderFitsList(); }
      };
    });

    box.querySelectorAll('[data-edit-price]').forEach(inp => {
      inp.onchange = () => {
        const [fid, idx] = inp.dataset.editPrice.split('|');
        const f = state.fits.find(x => x.id === fid);
        if (f && f.pieces[Number(idx)]) {
          f.pieces[Number(idx)].price = Math.max(0, Number(inp.value) || 0);
          saveState();
          const card = inp.closest('[data-fit-card]');
          const tot = f.pieces.reduce((s, p) => s + (Number(p.price) || 0), 0);
          card.querySelector('.fit-total-badge').textContent = 'Total: $' + tot.toLocaleString();
        }
      };
    });

    box.querySelectorAll('[data-custom-form]').forEach(form => {
      form.onsubmit = e => {
        e.preventDefault();
        const fid = form.dataset.customForm;
        const cname = form.elements.cname.value.trim();
        const cprice = Math.max(0, Number(form.elements.cprice.value) || 0);
        if (!cname) return;
        addPieceToFit(fid, { uid: 'cp-' + Date.now(), name: cname, category: 'Custom', price: cprice, thumb: null, stores: [] });
        showToast('Added "' + cname + '" ($' + cprice + ')');
      };
    });

    box.querySelectorAll('[data-locate-piece]').forEach(btn => {
      btn.onclick = () => {
        const [slugsStr, name] = btn.dataset.locatePiece.split('|');
        const slugs = slugsStr.split(',');
        const ids = MARKERS.filter(m => m.brandSlug && slugs.includes(m.brandSlug)).map(m => m.id);
        highlightMarkers(ids, name);
      };
    });

    box.querySelectorAll('[data-browse-for-fit]').forEach(btn => {
      btn.onclick = () => switchTab('clothes');
    });

    box.querySelectorAll('[data-del-fit]').forEach(btn => {
      btn.onclick = () => {
        state.fits = state.fits.filter(f => f.id !== btn.dataset.delFit);
        saveState();
        renderFitsList();
        showToast('Outfit deleted');
      };
    });
  }

  function openFitPicker(item) {
    pendingFitItem = item;
    $('fitPickerItemPreview').innerHTML =
      '<img src="' + esc(item.thumb) + '" alt="' + esc(item.name) + '" />' +
      '<div><div class="item-title">' + esc(item.name) + '</div><div class="item-sub"><span class="price-tag">' + fmtPrice(item.minPrice, item.maxPrice) + '</span> · ' + esc(item.category) + '</div></div>';
    const list = $('fitPickerList');
    list.innerHTML = state.fits.length ? state.fits.map(f => (
      '<button class="picker-fit-btn" data-pick-fit="' + f.id + '"><span>' + esc(f.name) + '</span><span class="tag">' + f.pieces.length + ' items</span></button>'
    )).join('') : '<div class="empty-state" style="padding:10px">No outfits yet — type a name below to create one!</div>';

    list.querySelectorAll('[data-pick-fit]').forEach(btn => {
      btn.onclick = () => {
        addPieceToFit(btn.dataset.pickFit, {
          uid: 'p-' + Date.now(), itemId: item.id, name: item.name, category: item.category,
          price: item.minPrice || 0, thumb: item.thumb, stores: item.stores
        });
        $('fitPickerModal').classList.add('hidden');
        showToast('Added ' + item.name + ' to outfit!');
      };
    });

    $('quickFitName').value = '';
    $('fitPickerModal').classList.remove('hidden');
  }

  // ===== CUSTOM PINS =====
  function setDropPinMode(on) {
    dropPinMode = on;
    $('map').classList.toggle('drop-pin-cursor', on);
    $('dropPinBanner').classList.toggle('hidden', !on);
    $('dropPinHudBtn').classList.toggle('active', on);
  }

  function openPinModal(coords, existingPin = null) {
    pendingPinCoords = coords;
    $('pinEditId').value = existingPin ? existingPin.id : '';
    $('pinModalTitle').textContent = existingPin ? 'Edit Custom Pin' : 'Add Custom Pin';
    $('pinModalCoords').textContent = 'X: ' + coords.x + ', Y: ' + coords.y;
    $('pinNameInput').value = existingPin ? existingPin.name : '';
    $('pinIconInput').value = existingPin ? (existingPin.icon || 'star') : 'star';
    $('pinNotesInput').value = existingPin ? (existingPin.notes || '') : '';
    selectedPinColor = existingPin ? (existingPin.color || '#ff4f8b') : '#ff4f8b';
    $('pinColorSwatches').querySelectorAll('.cswatch').forEach(b => {
      b.classList.toggle('active', b.dataset.color === selectedPinColor);
    });
    $('pinModal').classList.remove('hidden');
    setTimeout(() => $('pinNameInput').focus(), 40);
  }

  function renderCustomPinsList() {
    const q = ($('pinSearch').value || '').trim().toLowerCase();
    const list = state.customPins.filter(p => !q || p.name.toLowerCase().includes(q) || (p.notes || '').toLowerCase().includes(q));
    const box = $('customPinsList');
    box.innerHTML = list.length ? list.map(p => (
      '<div class="item-card" style="cursor:pointer" data-jump-pin="' + p.id + '">' +
        '<div class="item-card-top">' +
          '<div class="layer-dot" style="background:' + (p.color || '#ff4f8b') + '">' + (SVG_ICONS[p.icon || 'pin'] || SVG_ICONS.pin) + '</div>' +
          '<div class="item-info">' +
            '<div class="item-title">' + esc(p.name) + '</div>' +
            '<div class="item-sub"><span style="font-family:monospace;color:var(--cyan)">X: ' + p.x + ', Y: ' + p.y + '</span></div>' +
            (p.notes ? '<div class="item-sub" style="margin-top:3px">' + esc(p.notes) + '</div>' : '') +
          '</div>' +
        '</div>' +
      '</div>'
    )).join('') : '<div class="empty-state">No custom pins saved yet. Click <strong>Drop Pin</strong> or right-click anywhere on the map!</div>';

    box.querySelectorAll('[data-jump-pin]').forEach(el => {
      el.onclick = () => openCustomPinDetail(el.dataset.jumpPin);
    });
  }

  // ===== GLOBAL SEARCH =====
  function wireGlobalSearch() {
    const inp = $('globalSearch');
    const clearBtn = $('globalSearchClear');
    const drop = $('globalSearchResults');

    inp.oninput = () => {
      const q = inp.value.trim().toLowerCase();
      clearBtn.classList.toggle('hidden', !q);
      if (!q) { drop.classList.add('hidden'); return; }

      const hits = MARKERS.filter(m =>
        m.name.toLowerCase().includes(q) ||
        (m.district || '').toLowerCase().includes(q) ||
        (m.brand || '').toLowerCase().includes(q)
      ).slice(0, 12);

      drop.innerHTML = hits.length ? hits.map(m => {
        const meta = layerMeta(m.category);
        return (
          '<div class="search-hit" data-hit="' + m.id + '">' +
            '<div><div class="search-hit-name">' + esc(m.name) + '</div><div class="search-hit-meta">' + esc(m.salonType || meta.label) + (m.district ? ' · ' + esc(m.district) : '') + '</div></div>' +
            '<span style="font-family:monospace;font-size:10.5px;color:var(--cyan)">' + m.x + ', ' + m.y + '</span>' +
          '</div>'
        );
      }).join('') : '<div class="search-hit"><span class="search-hit-meta">No locations found</span></div>';
      drop.classList.remove('hidden');

      drop.querySelectorAll('[data-hit]').forEach(el => {
        el.onclick = () => { drop.classList.add('hidden'); openMarkerDetail(el.dataset.hit); };
      });
    };

    clearBtn.onclick = () => { inp.value = ''; clearBtn.classList.add('hidden'); drop.classList.add('hidden'); };
    document.addEventListener('click', e => {
      if (!e.target.closest('.global-search-wrap') && !e.target.closest('#globalSearchResults')) drop.classList.add('hidden');
    });
  }

  function updateBadges() {
    $('favCountPill').textContent = state.favMarkers.length;
    $('favStoresCnt').textContent = state.favMarkers.length;
    $('savedHairCount').textContent = state.savedHair.length + state.savedColors.length;
    $('favClothesCount').textContent = state.favClothes.length;

    const ob = $('outfitsBadge');
    ob.textContent = state.fits.length;
    ob.classList.toggle('hidden', state.fits.length === 0);

    const pb = $('pinsBadge');
    pb.textContent = state.customPins.length;
    pb.classList.toggle('hidden', state.customPins.length === 0);
  }

  function switchTab(tabName) {
    closeDetailDrawer();
    document.querySelectorAll('.main-tabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tabName));
  }

  function wireEvents() {
    $('collapseSidebarBtn').onclick = () => setSidebarCollapsed(true);
    $('expandSidebarBtn').onclick = () => setSidebarCollapsed(false);
    $('closeDrawerBtn').onclick = closeDetailDrawer;

    document.querySelectorAll('.main-tabs .tab-btn').forEach(btn => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });

    $('storesSubTabs').querySelectorAll('.sub-tab').forEach(btn => {
      btn.onclick = () => {
        activeStoreSub = btn.dataset.sub;
        $('storesSubTabs').querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('active', b === btn));
        const isLayers = activeStoreSub === 'layers';
        $('storesLayersView').classList.toggle('hidden', !isLayers);
        $('storesDirectoryView').classList.toggle('hidden', isLayers);
        if (!isLayers) renderStoresDirectory();
      };
    });
    $('storeDirSearch').oninput = renderStoresDirectory;
    $('storeDirChips').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        storeDirFilter = btn.dataset.val;
        $('storeDirChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderStoresDirectory();
      };
    });

    $('showAllLayersBtn').onclick = () => { LAYERS.forEach(l => activeLayers.add(l.id)); renderLayerList(); renderAllMarkers(); };
    $('hideAllLayersBtn').onclick = () => { activeLayers.clear(); renderLayerList(); renderAllMarkers(); };
    $('favoritesOnlyToggle').onchange = e => { favoritesOnly = e.target.checked; renderAllMarkers(); };

    $('hairSubTabs').querySelectorAll('.sub-tab').forEach(btn => {
      btn.onclick = () => {
        activeHairSub = btn.dataset.sub;
        $('hairSubTabs').querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('active', b === btn));
        renderHairPanel();
      };
    });
    $('hairSearch').oninput = renderHairPanel;
    $('hairCharChips').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        hairCharFilter = btn.dataset.val;
        $('hairCharChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderHairPanel();
      };
    });
    $('hairTypeChips').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        hairTypeFilter = btn.dataset.val;
        $('hairTypeChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderHairPanel();
      };
    });

    $('clothesSubTabs').querySelectorAll('.sub-tab').forEach(btn => {
      btn.onclick = () => {
        activeClothesSub = btn.dataset.sub;
        clothPageLimit = 40;
        $('clothesSubTabs').querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('active', b === btn));
        renderClothingCatalog();
      };
    });
    $('clothSearch').oninput = () => { clothPageLimit = 40; renderClothingCatalog(); };
    $('clothCharChips').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        clothCharFilter = btn.dataset.val;
        clothPageLimit = 40;
        $('clothCharChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderClothingCatalog();
      };
    });
    $('clothCatChips').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        clothCatFilter = btn.dataset.val;
        clothPageLimit = 40;
        $('clothCatChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderClothingCatalog();
      };
    });
    $('clothStoreFilter').onchange = e => { clothStoreFilter = e.target.value; clothPageLimit = 40; renderClothingCatalog(); };
    $('loadMoreClothBtn').onclick = () => { clothPageLimit += 40; renderClothingCatalog(); };

    $('createFitBtn').onclick = () => {
      const name = $('newFitName').value.trim();
      if (!name) { showToast('Enter an outfit name first'); return; }
      createFit(name, $('newFitChar').value);
      $('newFitName').value = '';
      showToast('Created outfit "' + name + '"');
    };
    $('closeFitPickerBtn').onclick = () => $('fitPickerModal').classList.add('hidden');
    $('quickCreateFitBtn').onclick = () => {
      const name = $('quickFitName').value.trim() || 'My Fit ' + (state.fits.length + 1);
      const fit = createFit(name, 'Both');
      if (pendingFitItem) {
        addPieceToFit(fit.id, {
          uid: 'p-' + Date.now(), itemId: pendingFitItem.id, name: pendingFitItem.name,
          category: pendingFitItem.category, price: pendingFitItem.minPrice || 0,
          thumb: pendingFitItem.thumb, stores: pendingFitItem.stores
        });
      }
      $('fitPickerModal').classList.add('hidden');
      showToast('Created "' + name + '" & added item!');
    };

    $('dayThemeBtn').onclick = () => setMapTheme('day');
    $('nightThemeBtn').onclick = () => setMapTheme('night');
    $('resetViewBtn').onclick = () => { clearHighlight(); map.flyTo([700, -1100], 2, { duration: 0.5 }); };
    $('clearHighlightBtn').onclick = clearHighlight;
    $('dropPinHudBtn').onclick = () => setDropPinMode(!dropPinMode);
    $('sidebarDropPinBtn').onclick = () => {
      if (window.innerWidth <= 820) setSidebarCollapsed(true);
      setDropPinMode(true);
    };
    $('cancelDropPinBtn').onclick = () => setDropPinMode(false);
    $('coordsHud').onclick = () => {
      navigator.clipboard?.writeText('X: ' + lastCoords.x + ', Y: ' + lastCoords.y).catch(() => {});
      showToast('Copied X: ' + lastCoords.x + ', Y: ' + lastCoords.y);
    };

    $('closePinModalBtn').onclick = () => $('pinModal').classList.add('hidden');
    $('cancelPinModalBtn').onclick = () => $('pinModal').classList.add('hidden');
    $('pinColorSwatches').querySelectorAll('.cswatch').forEach(btn => {
      btn.onclick = () => {
        selectedPinColor = btn.dataset.color;
        $('pinColorSwatches').querySelectorAll('.cswatch').forEach(b => b.classList.toggle('active', b === btn));
      };
    });
    $('pinForm').onsubmit = e => {
      e.preventDefault();
      const editId = $('pinEditId').value;
      const name = $('pinNameInput').value.trim();
      if (!name || !pendingPinCoords) return;
      const icon = $('pinIconInput').value;
      const notes = $('pinNotesInput').value.trim();
      if (editId) {
        const p = state.customPins.find(x => x.id === editId);
        if (p) Object.assign(p, { name, icon, color: selectedPinColor, notes });
      } else {
        state.customPins.unshift({
          id: 'pin-' + Date.now(), name, icon, color: selectedPinColor, notes,
          x: pendingPinCoords.x, y: pendingPinCoords.y
        });
      }
      activeLayers.add('custom-pins');
      saveState();
      $('pinModal').classList.add('hidden');
      renderLayerList();
      renderCustomPinsOnMap();
      renderCustomPinsList();
      showToast(editId ? 'Pin updated' : 'Pinned "' + name + '"');
    };
    $('pinSearch').oninput = renderCustomPinsList;

    $('exportJsonBtn').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'gta6-leonida-map-backup.json';
      a.click();
      showToast('Exported JSON backup');
    };
    $('importJsonInput').onchange = e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = Object.assign(structuredClone(defaultState), JSON.parse(reader.result));
          saveState();
          renderLayerList();
          renderAllMarkers();
          renderHairPanel();
          renderClothingCatalog();
          renderFitsList();
          renderCustomPinsList();
          showToast('Imported backup successfully!');
        } catch { showToast('Invalid JSON file'); }
      };
      reader.readAsText(file);
    };

    wireGlobalSearch();
  }

  // ===== PHOTO LIGHTBOX =====
  function openLightbox(src, title, kind) {
    let box = $('lightbox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'lightbox';
      box.className = 'lightbox hidden';
      box.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><div class="lightbox-stage"><img alt=""></div><div class="lightbox-caption"></div>';
      document.body.appendChild(box);
      box.addEventListener('click', e => { if (e.target === box || e.target.closest('.lightbox-close')) closeLightbox(); });
    }
    const img = box.querySelector('img');
    img.src = src;
    img.alt = title || '';
    box.querySelector('.lightbox-stage').classList.toggle('hair', kind === 'hair');
    box.querySelector('.lightbox-caption').textContent = title || '';
    box.classList.remove('hidden');
  }
  function closeLightbox() { const b = $('lightbox'); if (b) b.classList.add('hidden'); }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-lightbox]');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    openLightbox(t.dataset.lightbox, t.dataset.lbTitle, t.dataset.lbKind);
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // ===== STYLE MAGAZINES & CLOTHING UNLOCKS =====
  let MAG_STYLES = [];
  let CLOTH_UNLOCKS = [];
  let STOCK305 = null;
  let magMenuFilter = 'all';
  let unlockTypeFilter = 'all';
  const MAG_BY_MARKER = new Map();
  const STYLE_BY_MARKER = new Map();
  const UNLOCKS_BY_MARKER = new Map();

  function indexUnlocks() {
    MAG_BY_MARKER.clear(); STYLE_BY_MARKER.clear(); UNLOCKS_BY_MARKER.clear();
    MAG_STYLES.forEach(s => { MAG_BY_MARKER.set(s.markerId, s); STYLE_BY_MARKER.set(s.markerId, s); });
    CLOTH_UNLOCKS.forEach(u => (u.locations || []).forEach(l => {
      if (!UNLOCKS_BY_MARKER.has(l.markerId)) UNLOCKS_BY_MARKER.set(l.markerId, []);
      UNLOCKS_BY_MARKER.get(l.markerId).push(u);
    }));
    if (STOCK305 && !UNLOCKS_BY_MARKER.has(STOCK305.markerId)) UNLOCKS_BY_MARKER.set(STOCK305.markerId, []);
  }

  function isStock305Exclusive(it) {
    return !!it && Array.isArray(it.stores) && it.stores.length === 1 && it.stores[0] === 'stock-305';
  }

  function ensureLayerOn(cat) {
    if (cat && !activeLayers.has(cat)) {
      activeLayers.add(cat);
      renderLayerList();
      return true;
    }
    return false;
  }

  // Jump straight to a pin: turn its layer on if hidden, fly there, open its detail card.
  function jumpToUnlockMarker(id) {
    const m = MARKER_MAP.get(id);
    if (!m) return;
    const turnedOn = ensureLayerOn(m.category);
    highlightedMarkerIds = new Set([id]);
    renderAllMarkers();
    openMarkerDetail(id);
    flyToMarker(m.x, m.y, 5);
    const meta = layerMeta(m.category);
    showToast(turnedOn ? 'Turned on ' + meta.label + ' · ' + m.name : m.name);
  }

  function wireJumpButtons(root) {
    (root || document).querySelectorAll('[data-jump-marker]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); jumpToUnlockMarker(btn.dataset.jumpMarker); };
    });
  }

  function magPhotoHtml(m, title) {
    if (!m || !m.image) return '<span class="unlock-nophoto" title="No location photo">📍</span>';
    return '<span class="mag-photo" data-lightbox="' + esc(m.imageFull || m.image) + '" data-lb-title="' + esc(title || m.name) + '" title="Click to enlarge">' +
      '<img src="' + esc(m.image) + '" alt="' + esc(title || m.name) + '" loading="lazy" onerror="this.parentNode.hidden=true"></span>';
  }

  function magKindLabel(s) {
    return s.menu === 'Makeup' ? 'Make-up' : s.menu;
  }

  function renderMagStyleCard(s, compact) {
    const m = MARKER_MAP.get(s.markerId);
    const desc = m ? (m.description || '') : '';
    return (
      '<div class="item-card mag-card" data-mag-style="' + s.id + '">' +
        '<div class="item-card-top">' +
          '<div class="item-info">' +
            '<div class="item-title">' + esc(s.name) + '</div>' +
            '<div class="item-sub">' +
              '<span class="tag mag">📖 Magazine Unlock</span>' +
              '<span class="tag ' + s.character + '">' + s.character + '</span>' +
              '<span class="tag">' + esc(magKindLabel(s)) + '</span>' +
              '<span class="price-tag">$' + s.price + ' at salon</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="mag-loc">' +
          magPhotoHtml(m, m ? m.name : s.name) +
          '<div class="mag-loc-info">' +
            '<div class="mag-loc-title"><span class="pin-ico">📍</span> ' + esc(m ? m.name : 'Style Magazine') + (s.county ? ' · ' + esc(s.county) + ' County' : '') + '</div>' +
            (s.guideWhere ? '<div class="mag-dirs"><b>Where:</b> ' + esc(s.guideWhere.charAt(0).toUpperCase() + s.guideWhere.slice(1)) + '</div>' : '') +
            (desc && !compact ? '<div class="mag-dirs"><b>In game:</b> ' + esc(desc) + '</div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="item-actions wrap">' +
          '<button class="sm-btn map-jump" data-jump-marker="' + esc(s.markerId) + '">📍 Find on Map</button>' +
        '</div>' +
      '</div>'
    );
  }

  const MAG_INTRO = '<div class="unlock-intro"><strong>📖 Style Magazines (Unlockable Styles)</strong><br>' +
    'Scan a Style Magazine out in the world with the WAiNK phone app to unlock its look (you can\'t pick the magazine up). ' +
    'It then appears in the salon\'s <b>Magazine Styles</b> tab, where you buy it. ' +
    'There are 28 styling magazines: 13 for Jason (hair &amp; facial hair) and 15 for Lucia (hair &amp; make-up). ' +
    'The other 17 Style Magazine pins are tattoo magazines.</div>';

  function magFilterChipsHtml(id) {
    const opts = [['all', 'All 28'], ['jason', 'Jason'], ['lucia', 'Lucia'], ['Hair', 'Hair'], ['Facial Hair', 'Facial Hair'], ['Makeup', 'Make-up']];
    return '<div class="chip-row scrollable" id="' + id + '">' + opts.map(([v, l]) =>
      '<button class="chip ' + (magMenuFilter === v ? 'active' : '') + '" data-magf="' + v + '">' + l + '</button>').join('') + '</div>';
  }

  function filteredMagStyles(charF, q) {
    return MAG_STYLES.filter(s => {
      if (charF && charF !== 'all' && s.character !== charF) return false;
      if (magMenuFilter === 'jason' || magMenuFilter === 'lucia') { if (s.character !== magMenuFilter) return false; }
      else if (magMenuFilter !== 'all' && s.menu !== magMenuFilter) return false;
      if (q) {
        const m = MARKER_MAP.get(s.markerId);
        const hay = (s.name + ' ' + (s.guideName || '') + ' ' + s.guideWhere + ' ' + s.county + ' ' + (m ? m.name + ' ' + (m.description || '') : '')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderMagazineListHtml(charF, q, compact) {
    const list = filteredMagStyles(charF, q);
    return list.length ? list.map(s => renderMagStyleCard(s, compact)).join('') : '<div class="empty-state">No Style Magazine looks match.</div>';
  }

  function wireMagFilterChips(container, rerender) {
    if (!container) return;
    container.querySelectorAll('[data-magf]').forEach(btn => {
      btn.onclick = () => { magMenuFilter = btn.dataset.magf; rerender(); };
    });
  }

  // ----- Clothing unlocks -----
  const UNLOCK_TYPE_LABEL = {
    pickup: '📍 World Pickup', collectible: '🎯 Collectible / Side Activity', mission: '🎯 Mission Unlock',
    'easter-egg': '🥚 Easter Egg Reward', ultimate: '⭐ Ultimate Edition', edition: '⭐ Edition / Pre-order'
  };

  function unlockBadgesHtml(u) {
    const lock = '<span class="tag lock">🔒 Unlock Required</span>';
    const t = UNLOCK_TYPE_LABEL[u.type] || '';
    const cls = (u.type === 'ultimate' || u.type === 'edition') ? 'ult' : 'mag';
    return lock + (t ? '<span class="tag ' + cls + '">' + t + '</span>' : '');
  }

  function renderUnlockLocationHtml(l) {
    const m = MARKER_MAP.get(l.markerId);
    if (!m) return '';
    const name = l.label || m.name;
    return (
      '<div class="unlock-loc">' +
        magPhotoHtml(m, name) +
        '<div class="unlock-loc-info">' +
          '<div class="unlock-loc-name">📍 ' + esc(name) + '</div>' +
          (m.description && !l.label ? '<div class="unlock-loc-desc">' + esc(m.description) + '</div>' : (l.label && m.description ? '<div class="unlock-loc-desc">' + esc(m.description) + '</div>' : '')) +
          '<button class="sm-btn unlock-jump" data-jump-marker="' + esc(m.id) + '">📍 Find on Map</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderClothUnlockCard(u) {
    return (
      '<div class="item-card unlock-card" data-cloth-unlock="' + esc(u.id) + '">' +
        '<div class="item-card-top"><div class="item-info">' +
          '<div class="item-title">' + esc(u.name) + '</div>' +
          '<div class="item-sub">' + unlockBadgesHtml(u) +
            (u.character && u.character !== 'Both' ? '<span class="tag ' + u.character.toLowerCase() + '">' + esc(u.character) + '</span>' : (u.character === 'Both' ? '<span class="tag both">Both</span>' : '')) +
            '<span class="tag">' + esc(u.category) + '</span>' +
          '</div>' +
        '</div></div>' +
        '<div class="unlock-how"><b>How to unlock:</b> ' + esc(u.how) + (u.note ? ' ' + esc(u.note) : '') + '</div>' +
        ((u.locations || []).length ? '<div class="unlock-locs">' + u.locations.map(renderUnlockLocationHtml).join('') + '</div>' : '') +
      '</div>'
    );
  }

  function renderStock305UnlockCard(it, compactStoreMode) {
    const isFav = state.favClothes.includes(it.id);
    const s305 = MARKER_MAP.get(STOCK305 ? STOCK305.markerId : 'clothing-001');
    return (
      '<div class="cloth-card cloth-unlock-card">' +
        '<div class="cloth-img-wrap">' +
          '<img src="' + esc(it.thumb) + '" alt="' + esc(it.name) + '" loading="lazy" data-lightbox="' + esc(it.img || it.thumb) + '" data-lb-title="' + esc(it.name) + '" data-lb-kind="cloth" title="Click to zoom in" />' +
          '<span class="cloth-cat-badge">' + esc(it.category) + '</span>' +
          '<span class="cloth-unlock-badge">⭐ Ultimate Edition</span>' +
          '<button class="cloth-fav-corner ' + (isFav ? 'active' : '') + '" data-fav-cloth="' + esc(it.id) + '" title="Favorite item">' + (isFav ? '♥' : '♡') + '</button>' +
        '</div>' +
        '<div class="cloth-body">' +
          '<div class="cloth-name">' + esc(it.name) + '</div>' +
          '<div class="cloth-meta"><span class="price-tag">' + fmtPrice(it.minPrice, it.maxPrice) + '</span><span>' + (it.colors > 1 ? it.colors + ' colors' : it.character) + '</span></div>' +
          '<div class="cloth-unlock-note">🔒 Unlock Required · ⭐ Only at Stock 305 (Ultimate Edition store, Stockyard)</div>' +
          (s305 && s305.image && !compactStoreMode ? '<span class="mag-photo" style="width:100%;height:70px;flex-basis:auto;margin-top:4px" data-lightbox="' + esc(s305.imageFull || s305.image) + '" data-lb-title="Stock 305, Stockyard" title="Click to enlarge"><img src="' + esc(s305.image) + '" alt="Stock 305 storefront" loading="lazy" onerror="this.parentNode.hidden=true"></span>' : '') +
          '<div class="cloth-actions">' +
            '<button class="sm-btn primary" data-add-fit="' + esc(it.id) + '">+ Outfit</button>' +
            '<button class="sm-btn unlock-jump" data-jump-marker="clothing-001">📍 Find on Map</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function stock305Exclusives() {
    return CLOTHING_ITEMS.filter(isStock305Exclusive);
  }

  function renderUnlockablesCatalog() {
    const q = ($('clothSearch').value || '').trim().toLowerCase();
    const charOk = ch => clothCharFilter === 'All' || !ch || ch === 'Both' || ch === clothCharFilter;
    const world = CLOTH_UNLOCKS.filter(u => {
      if (unlockTypeFilter !== 'all' && unlockTypeFilter !== u.type) return false;
      if (!charOk(u.character)) return false;
      if (clothCatFilter !== 'All' && clothCatFilter !== '__unlocks__' && u.category !== clothCatFilter) return false;
      if (q && !(u.name.toLowerCase().includes(q) || u.how.toLowerCase().includes(q))) return false;
      return true;
    });
    const stock = (unlockTypeFilter === 'all' || unlockTypeFilter === 'ultimate') ? stock305Exclusives().filter(it => {
      if (!charOk(it.character)) return false;
      if (clothCatFilter !== 'All' && clothCatFilter !== '__unlocks__' && it.category !== clothCatFilter) return false;
      if (q && !it.name.toLowerCase().includes(q) && !'stock 305'.includes(q)) return false;
      return true;
    }) : [];

    const total = CLOTH_UNLOCKS.length + stock305Exclusives().length;
    $('catalogStatus').textContent = 'Showing ' + (world.length + stock.length) + ' of ' + total + ' unlockable clothing items';
    const chips = [['all', 'All unlocks'], ['ultimate', '⭐ Ultimate Edition'], ['mission', '🎯 Mission'], ['collectible', '🎯 Collectible'], ['pickup', '📍 World Pickup'], ['easter-egg', '🥚 Easter Egg'], ['edition', '⭐ Edition / Pre-order']];
    const grid = $('clothingGrid');
    grid.innerHTML =
      '<div class="unlock-list-full">' +
        '<div class="unlock-intro cloth"><strong>🔒 Unlockable clothing</strong><br>Clothes you can\'t just buy at a normal store: Stock 305 exclusives (Ultimate Edition), world pickups, mission &amp; side-activity rewards, easter eggs and edition bonuses. Each one says how to unlock it and where, with a location photo and <b>Find on Map</b> when it has a map spot.</div>' +
        '<div class="chip-row scrollable" id="unlockTypeChips">' + chips.map(([v, l]) => '<button class="chip ' + (unlockTypeFilter === v ? 'active' : '') + '" data-unlockf="' + v + '">' + l + '</button>').join('') + '</div>' +
      '</div>' +
      (world.length ? '<div class="unlock-group-title">🎯 World, mission &amp; edition unlocks (' + world.length + ')</div><div class="unlock-list-full">' + world.map(renderClothUnlockCard).join('') + '</div>' : '') +
      (stock.length ? '<div class="unlock-group-title">⭐ Stock 305 exclusives — Ultimate Edition (' + stock.length + ')</div>' + stock.map(it => renderStock305UnlockCard(it, false)).join('') : '') +
      (!world.length && !stock.length ? '<div class="empty-state" style="grid-column:1/-1">No unlockable clothing matches.</div>' : '');
    $('loadMoreClothBtn').classList.add('hidden');
    wireClothCardButtons(grid);
    wireJumpButtons(grid);
    grid.querySelectorAll('[data-unlockf]').forEach(btn => {
      btn.onclick = () => { unlockTypeFilter = btn.dataset.unlockf; renderUnlockablesCatalog(); };
    });
  }

  // Detail card extras for Style Magazines and clothing-unlock locations
  function buildUnlockMarkerDrawerSection(m) {
    let html = '';
    const s = STYLE_BY_MARKER.get(m.id);
    if (m.category === 'style-magazine') {
      if (s) {
        html += '<div class="drawer-unlock-box"><div class="item-sub" style="margin-bottom:4px"><span class="tag mag">📖 Magazine Unlock</span><span class="tag ' + s.character + '">' + s.character + '</span><span class="tag">' + esc(magKindLabel(s)) + '</span></div>' +
          '<div><b>Unlocks:</b> ' + esc(s.name) + ' (' + s.character.charAt(0).toUpperCase() + s.character.slice(1) + ' ' + esc(s.kind) + ')' + (s.guideName ? ' · also listed as “' + esc(s.guideName) + '”' : '') + '</div>' +
          '<div><b>How:</b> Scan this magazine with the WAiNK phone app, then buy the look at any salon under <b>Magazine Styles</b> for $' + s.price + '.</div>' +
          (s.guideWhere ? '<div><b>Where:</b> ' + esc(s.guideWhere.charAt(0).toUpperCase() + s.guideWhere.slice(1)) + (s.county ? ' (' + esc(s.county) + ' County)' : '') + '</div>' : '') +
          '<div class="item-actions wrap" style="margin-top:6px"><button class="sm-btn map-jump" data-open-mag-list="1">📖 All Style Magazine styles</button></div></div>';
      } else if (/^Tattoo Magazine/i.test(m.name)) {
        html += '<div class="drawer-unlock-box"><span class="tag mag">📖 Tattoo Magazine</span> <div style="margin-top:4px">Scan it with WAiNK to unlock this tattoo design at tattoo parlors.</div></div>';
      }
    }
    const us = UNLOCKS_BY_MARKER.get(m.id) || [];
    if (us.length || (STOCK305 && m.id === STOCK305.markerId)) {
      html += '<div class="divider"></div><div class="panel-row-between"><span class="section-label">🔒 Unlocks clothing</span></div><div class="card-list related-unlocks">';
      if (STOCK305 && m.id === STOCK305.markerId) {
        html += '<div class="item-card unlock-card"><div class="item-title">⭐ ' + stock305Exclusives().length + ' Stock 305 exclusive items</div><div class="unlock-how">' + esc(STOCK305.how) + '</div>' +
          '<div class="item-actions"><button class="sm-btn unlock-jump" data-open-unlocks="ultimate">🔒 See Stock 305 exclusives</button></div></div>';
      }
      html += us.map(renderClothUnlockCard).join('') + '</div>';
    }
    return html;
  }

  function wireUnlockMarkerDrawer(m) {
    const dc = $('drawerContent');
    wireJumpButtons(dc);
    dc.querySelectorAll('[data-open-mag-list]').forEach(b => {
      b.onclick = () => { closeDetailDrawer(); switchTab('hair'); setHairSub('magazines'); };
    });
    dc.querySelectorAll('[data-open-unlocks]').forEach(b => {
      b.onclick = () => { closeDetailDrawer(); switchTab('clothes'); setClothesUnlockFilter(b.dataset.openUnlocks || 'all'); };
    });
    const hero = dc.querySelector('.drawer-hero img');
    if (hero && (m.category === 'style-magazine' || m.category === 'clothing-unlock')) {
      hero.setAttribute('data-lightbox', m.imageFull || m.image);
      hero.setAttribute('data-lb-title', m.name);
      hero.title = 'Click to enlarge';
    }
  }

  function setHairSub(sub) {
    activeHairSub = sub;
    $('hairSubTabs').querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('active', b.dataset.sub === sub));
    renderHairPanel();
  }

  function setClothesUnlockFilter(type) {
    clothCatFilter = '__unlocks__';
    unlockTypeFilter = type || 'all';
    clothPageLimit = 40;
    $('clothCatChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b.dataset.val === '__unlocks__'));
    renderClothingCatalog();
  }

  async function boot() {
    initMap();
    wireEvents();

    if (window.innerWidth <= 820) setSidebarCollapsed(true);

    const [markers, hair, clothing, unlocks] = await Promise.all([
      fetch('data/markers.json').then(r => r.json()),
      fetch('data/hair.json').then(r => r.json()),
      fetch('data/clothing.json').then(r => r.json()),
      fetch('data/unlocks.json').then(r => r.json()).catch(() => null),
    ]);
    if (unlocks) {
      MAG_STYLES = unlocks.magazineStyles || [];
      CLOTH_UNLOCKS = unlocks.clothingUnlocks || [];
      STOCK305 = unlocks.stock305 || null;
      (unlocks.extraMarkers || []).forEach(x => { if (!markers.some(m => m.id === x.id)) markers.push(x); });
    }

    MARKERS = markers;
    MARKERS.forEach(m => MARKER_MAP.set(m.id, m));
    HAIR_STYLES = hair.styles;
    HAIR_COLORS = hair.colors;
    CLOTHING_ITEMS = clothing.items;
    CLOTHING_STORES = clothing.stores;
    indexUnlocks();

    const sel = $('clothStoreFilter');
    Object.entries(CLOTHING_STORES)
      .sort((a, b) => a[1].localeCompare(b[1]))
      .forEach(([slug, name]) => {
        const opt = document.createElement('option');
        opt.value = slug;
        opt.textContent = name;
        sel.appendChild(opt);
      });

    renderLayerList();
    renderAllMarkers();
    renderHairPanel();
    renderClothingCatalog();
    renderFitsList();
    renderCustomPinsList();
    updateBadges();
  }

  boot().catch(err => console.error('Boot error:', err));
})();
