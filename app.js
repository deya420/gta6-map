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
    { id: 'gun-store', label: 'Gun Stores', color: '#dc2626', icon: 'gun', defaultOn: true },
    { id: 'unique-weapon', label: 'Unique Weapons', color: '#b91c1c', icon: 'gun', defaultOn: false },
    { id: 'safehouse', label: 'Safehouses', color: '#10b981', icon: 'safehouse_icon', defaultOn: true },
    { id: 'story-location', label: 'Story Locations', color: '#f59e0b', icon: 'story', defaultOn: true },
    { id: 'bar-club', label: 'Bars & Clubs', color: '#d946ef', icon: 'cocktail', defaultOn: false },
    { id: 'gas-station', label: 'Gas Stations', color: '#0ea5e9', icon: 'gas_pump', defaultOn: false },
    { id: 'gang-hideout', label: 'Gang Hideouts', color: '#b91c1c', icon: 'gang_skull', defaultOn: true },
    { id: 'robbery', label: 'Robbery Spots', color: '#e11d48', icon: 'robbery', defaultOn: false },
    { id: 'style-magazine', label: 'Style Magazines', color: '#ec4899', icon: 'book', defaultOn: false },
    { id: 'clothing-unlock', label: 'Clothing Unlocks', color: '#fbbf24', icon: 'star', defaultOn: false },
    { id: 'tattoo', label: 'Tattoo Parlors', color: '#ef4444', icon: 'ink', defaultOn: false },
    { id: 'easter-egg', label: 'Easter Eggs', color: '#a3e635', icon: 'easter_egg', defaultOn: true },
    { id: 'strangers-freaks', label: 'Strangers & Freaks', color: '#8b5cf6', icon: 'sf_question', defaultOn: true },
    { id: 'random-event', label: 'NPC Interactions & Random Events', color: '#0d9488', icon: 'random_event', defaultOn: true },
    // Collectibles (all off by default so the map stays clean)
    { id: 'coll-card', label: "Collectible Cards", color: '#4f46e5', icon: 'coll_card', defaultOn: false, collectible: true },
    { id: 'coll-meteorite', label: "Meteorites", color: '#ea580c', icon: 'coll_meteorite', defaultOn: false, collectible: true },
    { id: 'coll-hidden-package', label: "Hidden Packages", color: '#b45309', icon: 'coll_package', defaultOn: false, collectible: true },
    { id: 'coll-cocaine-flamingo', label: "Cocaine Flamingos", color: '#ec4899', icon: 'coll_flamingo', defaultOn: false, collectible: true },
    { id: 'coll-treasure', label: "Kenton's Treasures", color: '#a16207', icon: 'coll_treasure', defaultOn: false, collectible: true },
    { id: 'coll-doubloon', label: "Doubloons", color: '#ca8a04', icon: 'coll_doubloon', defaultOn: false, collectible: true },
    { id: 'coll-shipwreck', label: "Kenton's Dive Sites", color: '#0e7490', icon: 'coll_shipwreck', defaultOn: false, collectible: true },
    { id: 'coll-underwater', label: "Underwater Discoveries", color: '#0284c7', icon: 'coll_underwater', defaultOn: false, collectible: true },
    { id: 'coll-ahol-street-art', label: "Ahol Street Art", color: '#0891b2', icon: 'coll_spray', defaultOn: false, collectible: true },
    { id: 'coll-mural', label: "1010 Murals", color: '#c2410c', icon: 'coll_mural', defaultOn: false, collectible: true },
    { id: 'coll-luxury-watch', label: "Luxury Watches", color: '#d4a017', icon: 'coll_watch', defaultOn: false, collectible: true },
    { id: 'coll-magazine', label: "Magazines, Books & Comics", color: '#e11d48', icon: 'coll_magazine', defaultOn: false, collectible: true },
    { id: 'coll-message-bottle', label: "Messages in a Bottle", color: '#0d9488', icon: 'coll_bottle', defaultOn: false, collectible: true },
    { id: 'coll-book-swap', label: "Book Swaps", color: '#16a34a', icon: 'coll_books', defaultOn: false, collectible: true },
    { id: 'coll-playlist', label: "Unique Playlists", color: '#9333ea', icon: 'coll_playlist', defaultOn: false, collectible: true },
    { id: 'coll-waink-landmark', label: "WAiNK: Landmarks", color: '#0f766e', icon: 'coll_waink_landmark', defaultOn: false, collectible: true },
    { id: 'coll-waink-curiosity', label: "WAiNK: Curiosities", color: '#7c3aed', icon: 'coll_waink_curio', defaultOn: false, collectible: true },
    { id: 'coll-waink-sculpture', label: "WAiNK: Sculptures", color: '#78716c', icon: 'coll_waink_sculpt', defaultOn: false, collectible: true },
    { id: 'coll-waink-peewee', label: "WAiNK: Peewees Billboards", color: '#d97706', icon: 'coll_waink_peewee', defaultOn: false, collectible: true },
    { id: 'coll-waink-noflusher', label: "WAiNK: No Flusher Tags", color: '#475569', icon: 'coll_waink_noflush', defaultOn: false, collectible: true },
    { id: 'coll-yellow-loot-box', label: "Yellow Loot Boxes", color: '#eab308', icon: 'coll_yellowbox', defaultOn: false, collectible: true },
    { id: 'coll-scoop-container', label: "SCOOP Containers", color: '#f97316', icon: 'coll_scoop', defaultOn: false, collectible: true },
    { id: 'custom-pins', label: 'My Custom Pins', color: '#ffd166', icon: 'pin', defaultOn: true },
  ];

  const SVG_ICONS = {
    easter_egg: '<svg viewBox="0 0 24 24" width="16" height="16"><defs><clipPath id="eggClip"><path d="M12 2.2c-4.1 0-7.1 6-7.1 11.3 0 4.7 3.1 8.3 7.1 8.3s7.1-3.6 7.1-8.3C19.1 8.2 16.1 2.2 12 2.2z"/></clipPath></defs><path fill="#ffd6ec" d="M12 2.2c-4.1 0-7.1 6-7.1 11.3 0 4.7 3.1 8.3 7.1 8.3s7.1-3.6 7.1-8.3C19.1 8.2 16.1 2.2 12 2.2z"/><g clip-path="url(#eggClip)"><path d="M3 9.2l2.2-1.8 2.3 1.8 2.2-1.8 2.3 1.8 2.2-1.8 2.3 1.8 2.2-1.8 2.3 1.8" fill="none" stroke="#ff3fa4" stroke-width="1.7" stroke-linejoin="round"/><rect x="3" y="11.6" width="18" height="2.6" fill="#22d3ee"/><path d="M3 17.4c1.5-1.6 3-1.6 4.5 0s3 1.6 4.5 0 3-1.6 4.5 0 3 1.6 4.5 0" fill="none" stroke="#facc15" stroke-width="1.8"/><circle cx="8.2" cy="5.9" r="1" fill="#a855f7"/><circle cx="12" cy="4.7" r="1" fill="#22c55e"/><circle cx="15.8" cy="5.9" r="1" fill="#a855f7"/></g><path fill="none" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" d="M12 2.2c-4.1 0-7.1 6-7.1 11.3 0 4.7 3.1 8.3 7.1 8.3s7.1-3.6 7.1-8.3C19.1 8.2 16.1 2.2 12 2.2z"/></svg>',
    random_event: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M10.1 3.4h3.8l-.6 10.4h-2.6z" fill="#fff" stroke="#09090d" stroke-width="3" stroke-linejoin="round" paint-order="stroke fill"/><rect x="10.2" y="16.6" width="3.6" height="3.6" rx="0.8" fill="#fff" stroke="#09090d" stroke-width="3" stroke-linejoin="round" paint-order="stroke fill"/></svg>',
    sf_question: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M7.4 8.6c0-3 2-4.9 4.7-4.9 2.8 0 4.7 1.8 4.7 4.3 0 2-1 3.1-2.6 4.2-1.1.8-1.6 1.4-1.6 2.7v.5h-2.9v-.7c0-2 .7-3.1 2.2-4.2 1-.7 1.5-1.2 1.5-2.2 0-1.1-.8-1.8-1.8-1.8-1.1 0-1.9.8-1.9 2.1z" fill="#ffe14d" stroke="#09090d" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke fill"/><circle cx="11.1" cy="19.3" r="1.9" fill="#ffe14d" stroke="#09090d" stroke-width="3" paint-order="stroke fill"/></svg>',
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
    gun: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M2.5 8.2h16.5v2.2h2.5v2.2h-2.5v1.2H11.5l-1.4 6.2H6.4l1.3-5.7H5.5l-.8-1.5H2.5z"/><path fill="var(--pin-bg, #dc2626)" d="M11.6 12.2h2.6v1.4h-2.6z"/><circle cx="5.2" cy="10.2" r="0.9" fill="var(--pin-bg, #dc2626)"/></svg>',
    story: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke fill" d="M12 2.2 14.9 8.2l6.6.9-4.8 4.6 1.2 6.6L12 17.2 6.1 20.3l1.2-6.6-4.8-4.6 6.6-.9z"/><circle cx="12" cy="12" r="2.2" fill="var(--pin-bg, #f59e0b)"/></svg>',
    safehouse_icon: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke fill" d="M12 2.6 2.6 10.6h2.6v9.8h13.6v-9.8h2.6z"/><rect x="9.6" y="13.2" width="4.8" height="7.2" rx="0.6" fill="var(--pin-bg, #10b981)"/><rect x="10.2" y="8.2" width="3.6" height="2.8" rx="0.5" fill="var(--pin-bg, #10b981)"/></svg>',
    cocktail: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M3.5 4.5h17l-7.2 8.2v6.1h3.5v2H7.2v-2h3.5v-6.1z"/><path stroke="var(--pin-bg, #d946ef)" stroke-width="1.6" stroke-linecap="round" d="M7.2 7.4h9.6"/><circle cx="14.2" cy="6.6" r="1.4" fill="var(--pin-bg, #d946ef)"/></svg>',
    gas_pump: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M4.5 4.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16h-11zM3 20.5h14v1.5H3z"/><rect x="6.8" y="5.2" width="6.4" height="4.6" rx="0.8" fill="var(--pin-bg, #0ea5e9)"/><path fill="none" stroke="#09090d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M15.5 9.5h1.8a1.5 1.5 0 0 1 1.5 1.5v5.5a1.5 1.5 0 0 0 3 0V8.2l-2.3-2.5"/><path fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M15.5 9.5h1.8a1.5 1.5 0 0 1 1.5 1.5v5.5a1.5 1.5 0 0 0 3 0V8.2l-2.3-2.5"/></svg>',
    cp_star: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="m12 2.3 2.95 6.05 6.65.95-4.8 4.65 1.15 6.6L12 17.45l-5.95 3.1 1.15-6.6-4.8-4.65 6.65-.95z"/></svg>',
    cp_car: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M4.2 11.2 5.9 6.6A2 2 0 0 1 7.8 5.3h8.4a2 2 0 0 1 1.9 1.3l1.7 4.6c.9.3 1.5 1.1 1.5 2.1v3.4c0 .6-.4 1-1 1h-1v1.1c0 .7-.5 1.2-1.2 1.2h-.9c-.7 0-1.2-.5-1.2-1.2v-1.1H8v1.1c0 .7-.5 1.2-1.2 1.2h-.9c-.7 0-1.2-.5-1.2-1.2v-1.1h-1c-.6 0-1-.4-1-1v-3.4c0-1 .6-1.8 1.5-2.1z"/><path fill="var(--pin-bg, #333)" d="M7.6 7.2h8.8l1.25 3.6H6.35z"/><circle cx="6.9" cy="14.1" r="1.25" fill="var(--pin-bg, #333)"/><circle cx="17.1" cy="14.1" r="1.25" fill="var(--pin-bg, #333)"/></svg>',
    cp_pin: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M12 2.2c-3.9 0-6.9 3-6.9 6.8 0 4.9 6.1 12.4 6.9 13.3.8-.9 6.9-8.4 6.9-13.3 0-3.8-3-6.8-6.9-6.8z"/><circle cx="12" cy="9" r="2.6" fill="var(--pin-bg, #333)"/></svg>',
    cp_money: '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="9.4" fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill"/><circle cx="12" cy="12" r="7.1" fill="none" stroke="var(--pin-bg, #333)" stroke-width="1"/><text x="12" y="16.6" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="12.5" fill="var(--pin-bg, #333)">$</text></svg>',
    cp_house: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M12 2.6 2.6 10.6h2.6v9.8h13.6v-9.8h2.6z"/><rect x="9.6" y="13.2" width="4.8" height="7.2" rx="0.6" fill="var(--pin-bg, #10b981)"/><rect x="10.2" y="8.2" width="3.6" height="2.8" rx="0.5" fill="var(--pin-bg, #10b981)"/></svg>',
    cp_boat: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M12 2.4v11.2H4.2z"/><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M13.6 4.6 20 13.6h-6.4z"/><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M2.6 15.4h18.8l-2.3 4.3c-.4.7-1.1 1.1-1.9 1.1H6.8c-.8 0-1.5-.4-1.9-1.1z"/></svg>',
    cp_flag: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M5.2 2.6h1.9v18.8H5.2z"/><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M7.1 3.4h12.6l-2.9 4.3 2.9 4.3H7.1z"/><path fill="var(--pin-bg, #333)" d="M9.1 5.3h2v2h-2zM13.1 7.3h2v2h-2zM11.1 7.3h2v2h-2zM9.1 9.3h2v2h-2zM13.1 3.9h2v1.4h-2z" opacity=".9"/></svg>',
    cp_shirt: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M8.6 2.6h6.8l6.1 2.9-1.9 4.6-2.1-.9V21H6.5V9.2l-2.1.9L2.5 5.5z"/><path fill="none" stroke="var(--pin-bg, #333)" stroke-width="1.3" stroke-linecap="round" d="M9.4 3.1c.3 1.7 1.3 2.6 2.6 2.6s2.3-.9 2.6-2.6"/></svg>',
    cp_gun: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M2.5 8.2h16.5v2.2h2.5v2.2h-2.5v1.2H11.5l-1.4 6.2H6.4l1.3-5.7H5.5l-.8-1.5H2.5z"/><path fill="var(--pin-bg, #dc2626)" d="M11.6 12.2h2.6v1.4h-2.6z"/><circle cx="5.2" cy="10.2" r="0.9" fill="var(--pin-bg, #dc2626)"/></svg>',
    cp_camera: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M9.2 3.2h5.6l1.5 2.4H20a2 2 0 0 1 2 2v10.2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7.6a2 2 0 0 1 2-2h3.7z"/><circle cx="12" cy="12.7" r="4.3" fill="#fff" stroke="#09090d" stroke-width="1.6"/><circle cx="12" cy="12.7" r="2.5" fill="var(--pin-bg, #333)"/><circle cx="11.2" cy="11.9" r=".8" fill="#fff"/><rect x="17.6" y="7.2" width="2.4" height="1.6" rx=".5" fill="var(--pin-bg, #333)"/></svg>',
    cp_skull: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" d="M12 2.4c-5 0-8.6 3.5-8.6 8.2 0 2.6 1.2 4.7 3.1 6v2.3c0 1.4 1.1 2.5 2.5 2.5h6c1.4 0 2.5-1.1 2.5-2.5v-2.3c1.9-1.3 3.1-3.4 3.1-6 0-4.7-3.6-8.2-8.6-8.2z"/><circle cx="8.8" cy="10.8" r="2" fill="#09090d"/><circle cx="15.2" cy="10.8" r="2" fill="#09090d"/><path fill="#09090d" d="M12 13.4l-1.2 2.1h2.4z"/><path stroke="#09090d" stroke-width="1.2" d="M10.2 17.4v3.4M13.8 17.4v3.4"/></svg>',
    cp_heart: '<svg viewBox="0 0 24 24" width="15" height="15" fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill"><path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    gang_skull: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#e9edf2" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M12 2.2c-4.3 0-6.9 3.1-6.9 7.4v4.1c0 4.7 2.8 8.1 6.9 8.1s6.9-3.4 6.9-8.1V9.6c0-4.3-2.6-7.4-6.9-7.4z"/><path fill="#fff" stroke="#09090d" stroke-width="1" stroke-linejoin="round" paint-order="stroke fill" d="M6.6 8.1h10.8v3.6c-2.4.9-8.4.9-10.8 0z"/><ellipse cx="9.3" cy="9.9" rx="1.35" ry="1.05" fill="#09090d"/><ellipse cx="14.7" cy="9.9" rx="1.35" ry="1.05" fill="#09090d"/><path fill="#09090d" d="M12 12.9c-2.35 0-4.05 1.65-4.05 3.8 0 2.2 1.75 3.9 4.05 3.9s4.05-1.7 4.05-3.9c0-2.15-1.7-3.8-4.05-3.8z"/><text x="12" y="19.05" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="6.4" fill="#ffd84d" stroke="#09090d" stroke-width=".35" paint-order="stroke fill">$</text></svg>',
    robbery: '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" stroke="#09090d" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke fill" d="M8.5 3.2h7l-1.4 3.3h-4.2zM8.8 7.5h6.4c3.4 2.1 4.6 5.1 4.6 8.2 0 3.1-2.6 5.3-7.8 5.3s-7.8-2.2-7.8-5.3c0-3.1 1.2-6.1 4.6-8.2z"/><path fill="none" stroke="var(--pin-bg, #e11d48)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M12 10.4v7.6M14 12.1c0-.9-.9-1.4-2-1.4s-2 .5-2 1.4.8 1.3 2 1.6 2 .7 2 1.6-.9 1.5-2 1.5-2-.6-2-1.5"/></svg>',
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
    coll_card: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><rect x=\"3\" y=\"4.5\" width=\"11\" height=\"15\" rx=\"1.6\" transform=\"rotate(-14 8.5 12)\" fill=\"#93c5fd\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><rect x=\"9\" y=\"3.5\" width=\"11.5\" height=\"16.5\" rx=\"1.6\" transform=\"rotate(8 14.75 11.75)\" fill=\"#fff7e6\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><g transform=\"rotate(8 14.75 11.75)\"><path d=\"M14.8 6.6c-2.6 2.6-4.2 3.8-4.2 5.4 0 1.1.9 1.9 1.9 1.9.5 0 .9-.2 1.2-.5l-.6 2.3h2.4l-.6-2.3c.3.3.7.5 1.2.5 1 0 1.9-.8 1.9-1.9 0-1.6-1.6-2.8-3.2-5.4z\" fill=\"#e11d48\"/><circle cx=\"10.9\" cy=\"5.6\" r=\".9\" fill=\"#e11d48\"/><circle cx=\"18.6\" cy=\"18\" r=\".9\" fill=\"#e11d48\"/></g></svg>",
    coll_meteorite: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M21.8 2.2 13.5 6.2l3.6 1 1 3.6z\" fill=\"#fb923c\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M20.6 5.4 14.9 8.4l2.1.6.6 2.1z\" fill=\"#fde047\"/><circle cx=\"9.2\" cy=\"14.8\" r=\"6.6\" fill=\"#8b5e3c\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><circle cx=\"6.9\" cy=\"13.2\" r=\"1.7\" fill=\"#5b3a22\"/><circle cx=\"11.3\" cy=\"17.3\" r=\"1.4\" fill=\"#5b3a22\"/><circle cx=\"11.6\" cy=\"12.4\" r=\"1\" fill=\"#5b3a22\"/><path d=\"M5.6 18.4c1 .9 2.3 1.4 3.6 1.4\" fill=\"none\" stroke=\"#c99a6b\" stroke-width=\"1.2\" stroke-linecap=\"round\"/></svg>",
    coll_package: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M12 2.6 21 6.8v10.4L12 21.4 3 17.2V6.8z\" fill=\"#c8956a\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M3 6.8 12 11l9-4.2M12 11v10.4\" fill=\"none\" stroke=\"#09090d\" stroke-width=\"1.4\"/><path d=\"M7.5 4.7 16.5 9v3.2l-2.2-1v-1.4l-4.6-2.1z\" fill=\"#f8fafc\" stroke=\"#09090d\" stroke-width=\"1\"/></svg>",
    coll_flamingo: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M14.5 21.5v-6\" stroke=\"#09090d\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M14.5 21.5v-6\" stroke=\"#fb7185\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M14.8 15.8c-4.6.2-8-1.6-8.3-4.6-.2-2.6 1.8-4.6 4.6-4.6 1.6 0 2.6.6 3.2 1.4\" fill=\"#f472b6\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M13.6 7.6c-.4-2.8.6-5.2 3-5.2 1.7 0 2.8 1.2 2.6 2.6l2.6 1.2-2.6.9\" fill=\"#f472b6\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><circle cx=\"17.2\" cy=\"4.6\" r=\".8\" fill=\"#09090d\"/><path d=\"M21.8 6.2 19.6 6l.4 1.3z\" fill=\"#09090d\"/><path d=\"M8.6 11.6c1.6.8 3.6.8 5.2 0\" fill=\"none\" stroke=\"#be185d\" stroke-width=\"1.2\" stroke-linecap=\"round\"/></svg>",
    coll_spray: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M7 8.2c0-1.2.8-2 2-2h6c1.2 0 2 .8 2 2V21H7z\" fill=\"#22d3ee\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><rect x=\"9.6\" y=\"2.4\" width=\"4.8\" height=\"3.4\" rx=\".8\" fill=\"#f43f5e\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><rect x=\"7\" y=\"10.4\" width=\"10\" height=\"3\" fill=\"#fde047\" stroke=\"#09090d\" stroke-width=\"1\"/><path d=\"M17.8 3.2h2.2M18.4 1.6l1.8-.8M18.4 5l1.8.8\" stroke=\"#f0abfc\" stroke-width=\"1.4\" stroke-linecap=\"round\"/></svg>",
    coll_mural: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><rect x=\"2.5\" y=\"4\" width=\"19\" height=\"16\" rx=\"1.2\" fill=\"#b45309\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M2.5 9.3h19M2.5 14.6h19M8 4v5.3M16 4v5.3M12 9.3v5.3M6 14.6V20M18 14.6V20\" stroke=\"#7c2d12\" stroke-width=\"1\"/><path d=\"M6.5 16.5c2-6 4-6 5.5-2s3.5 3 5.5-4\" fill=\"none\" stroke=\"#f0abfc\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"17.5\" cy=\"7.2\" r=\"1.8\" fill=\"#fde047\" stroke=\"#09090d\" stroke-width=\".8\"/></svg>",
    coll_books: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><rect x=\"3.5\" y=\"15.2\" width=\"17\" height=\"5\" rx=\"1\" fill=\"#ef4444\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><rect x=\"4.5\" y=\"10\" width=\"15\" height=\"5\" rx=\"1\" fill=\"#22c55e\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><rect x=\"3\" y=\"4.6\" width=\"16\" height=\"5\" rx=\"1\" fill=\"#3b82f6\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M6.5 4.6v5M7.5 10v5M6.5 15.2v5\" stroke=\"#fff\" stroke-width=\"1.2\"/></svg>",
    coll_watch: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M8.6 8 9.4 2.2h5.2L15.4 8M8.6 16l.8 5.8h5.2l.8-5.8\" fill=\"#a16207\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><circle cx=\"12\" cy=\"12\" r=\"6\" fill=\"#fde68a\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#fffbeb\"/><path d=\"M12 9.6V12l1.8 1.2\" fill=\"none\" stroke=\"#09090d\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><path d=\"M18 10.6h1.4v2.8H18\" fill=\"#facc15\" stroke=\"#09090d\" stroke-width=\"1\"/></svg>",
    coll_magazine: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M12 6.2C9.6 4.4 6.4 4 3 4.6v13.8c3.4-.6 6.6-.2 9 1.6 2.4-1.8 5.6-2.2 9-1.6V4.6c-3.4-.6-6.6-.2-9 1.6z\" fill=\"#fef3c7\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M12 6.2V20\" stroke=\"#09090d\" stroke-width=\"1.3\"/><path d=\"M5 8.4h5.2M5 11.2h5.2M5 14h3.6\" stroke=\"#f97316\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M13.8 8.2h5.2v6.2h-5.2z\" fill=\"#60a5fa\" stroke=\"#09090d\" stroke-width=\"1\"/><polygon points=\"16.40,8.90 17.03,10.43 18.68,10.56 17.43,11.63 17.81,13.24 16.40,12.38 14.99,13.24 15.37,11.63 14.12,10.56 15.77,10.43\" fill=\"#fde047\" stroke=\"#09090d\" stroke-width=\"1\" stroke-linejoin=\"round\"/></svg>",
    coll_bottle: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M9.6 2.4h4.8v3.2c0 .8 3 2.2 3 5V20c0 1-.7 1.7-1.7 1.7H8.3c-1 0-1.7-.7-1.7-1.7v-9.4c0-2.8 3-4.2 3-5z\" fill=\"#7dd3fc\" fill-opacity=\".95\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><rect x=\"9.2\" y=\"1.6\" width=\"5.6\" height=\"2.2\" rx=\".5\" fill=\"#b45309\" stroke=\"#09090d\" stroke-width=\"1.2\"/><rect x=\"8.8\" y=\"11.4\" width=\"6.4\" height=\"6.4\" rx=\".6\" transform=\"rotate(-12 12 14.6)\" fill=\"#fef9c3\" stroke=\"#09090d\" stroke-width=\"1\"/><path d=\"M10 14h3.6M10.2 15.8h2.8\" stroke=\"#a16207\" stroke-width=\".9\" stroke-linecap=\"round\"/></svg>",
    coll_treasure: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M3 10.5C3 6.6 6.6 4 12 4s9 2.6 9 6.5v1.7H3z\" fill=\"#b45309\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><rect x=\"3\" y=\"12\" width=\"18\" height=\"8.2\" rx=\"1\" fill=\"#92400e\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M3 12.2h18\" stroke=\"#facc15\" stroke-width=\"1.6\"/><path d=\"M6.6 4.9v15.3M17.4 4.9v15.3\" stroke=\"#facc15\" stroke-width=\"1.8\"/><rect x=\"10.2\" y=\"10.2\" width=\"3.6\" height=\"4.6\" rx=\".8\" fill=\"#fde047\" stroke=\"#09090d\" stroke-width=\"1.2\"/><circle cx=\"12\" cy=\"12.2\" r=\".7\" fill=\"#09090d\"/></svg>",
    coll_doubloon: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><circle cx=\"12\" cy=\"12\" r=\"9.3\" fill=\"#f59e0b\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><circle cx=\"12\" cy=\"12\" r=\"6.6\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"1.2\"/><polygon points=\"12.00,7.80 13.16,10.60 16.18,10.84 13.88,12.81 14.59,15.76 12.00,14.18 9.41,15.76 10.12,12.81 7.82,10.84 10.84,10.60\" fill=\"#b45309\" stroke=\"#09090d\" stroke-width=\"1\" stroke-linejoin=\"round\"/></svg>",
    coll_shipwreck: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M3 21c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g transform=\"rotate(-18 12 12)\"><path d=\"M2.8 12.6h18.4l-2.6 5.4H5.6z\" fill=\"#92400e\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M11.2 12.6V3.2l6 4.4-6 2.2\" fill=\"#f1f5f9\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M11.2 3.2v9.4\" stroke=\"#09090d\" stroke-width=\"1.2\"/></g><path d=\"M3 21c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0\" fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>",
    coll_underwater: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M2.8 8.4c0-1.4 1-2.4 2.4-2.4h10.2c1.4 0 2.4 1 2.4 2.4v3.4c0 3-2.4 5.4-5.2 5.4h-1c-.9 0-1.4-.6-2.3-1.6-.9 1-1.4 1.6-2.3 1.6h-1c-1.9 0-3.2-1.6-3.2-3.6z\" fill=\"#38bdf8\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M5.4 8.6h9.8v3c0 1.8-1.4 3.2-3.2 3.2h-.8c-.6 0-1-.4-1.5-1-.5.6-.9 1-1.5 1h-.4c-1.4 0-2.4-1.2-2.4-2.6z\" fill=\"#e0f2fe\"/><path d=\"M19.4 3v13.2c0 1.6-1 2.6-2.4 2.6\" fill=\"none\" stroke=\"#09090d\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M19.4 3v13.2c0 1.6-1 2.6-2.4 2.6\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>",
    coll_playlist: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><circle cx=\"12\" cy=\"12\" r=\"9.3\" fill=\"#a855f7\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"#f5d0fe\" stroke=\"#09090d\" stroke-width=\"1\"/><path d=\"M13.2 15.6V6.4l5-1.2v2.6l-3.4.8v7\" fill=\"none\" stroke=\"#09090d\" stroke-width=\"3.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M13.2 15.6V6.4l5-1.2v2.6l-3.4.8v7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"11.4\" cy=\"15.8\" rx=\"2.1\" ry=\"1.6\" fill=\"#fff\" stroke=\"#09090d\" stroke-width=\"1.2\"/></svg>",
    coll_waink_curio: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><circle cx=\"10.4\" cy=\"10.4\" r=\"7.4\" fill=\"#c4b5fd\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M15.8 15.8 21.4 21.4\" stroke=\"#09090d\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M15.8 15.8 21.4 21.4\" stroke=\"#6d28d9\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M8.2 8.6c0-1.4 1-2.3 2.3-2.3s2.3.9 2.3 2.1c0 1-.5 1.5-1.3 2-.6.4-.8.7-.8 1.3\" fill=\"none\" stroke=\"#09090d\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><circle cx=\"10.6\" cy=\"13.6\" r=\"1\" fill=\"#09090d\"/></svg>",
    coll_waink_landmark: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M8.4 6.2 9.8 3.8h4.4l1.4 2.4H20c1 0 1.8.8 1.8 1.8v10.2c0 1-.8 1.8-1.8 1.8H4c-1 0-1.8-.8-1.8-1.8V8c0-1 .8-1.8 1.8-1.8z\" fill=\"#2dd4bf\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><circle cx=\"12\" cy=\"12.8\" r=\"4.2\" fill=\"#f0fdfa\" stroke=\"#09090d\" stroke-width=\"1.6\"/><circle cx=\"12\" cy=\"12.8\" r=\"2\" fill=\"#0f766e\"/><circle cx=\"18.6\" cy=\"9\" r=\".9\" fill=\"#fde047\"/></svg>",
    coll_waink_sculpt: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M8.4 9.2c0-3.2 1.5-5.4 3.6-5.4s3.6 2.2 3.6 5.4c0 1.8-.6 2.8-1.2 3.6h2.2v2.4H7.4v-2.4h2.2c-.6-.8-1.2-1.8-1.2-3.6z\" fill=\"#e7e5e4\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M5.6 15.2h12.8l1.2 6H4.4z\" fill=\"#a8a29e\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M8 18.2h8\" stroke=\"#57534e\" stroke-width=\"1.1\" stroke-linecap=\"round\"/></svg>",
    coll_waink_peewee: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><rect x=\"2.4\" y=\"3.4\" width=\"19.2\" height=\"12\" rx=\"1\" fill=\"#fef08a\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M8.4 15.4 7.4 21.6M15.6 15.4l1 6.2\" stroke=\"#09090d\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M8.4 15.4 7.4 21.6M15.6 15.4l1 6.2\" stroke=\"#a16207\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"9\" cy=\"8.6\" r=\"2.2\" fill=\"#fb923c\" stroke=\"#09090d\" stroke-width=\"1\"/><path d=\"M12.6 7h5.6M12.6 10.2h4\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>",
    coll_waink_noflush: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><circle cx=\"12\" cy=\"12\" r=\"9.3\" fill=\"#f8fafc\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M7.6 6.4h3v3.4h4.6c0 3.4-1.4 4.6-2.6 5l1 3H8.8l.8-3.2c-.9-.8-2-2.2-2-5.2z\" fill=\"#60a5fa\" stroke=\"#09090d\" stroke-width=\"1\"/><path d=\"M5.4 5.4 18.6 18.6\" stroke=\"#fff\" stroke-width=\"4.4\" stroke-linecap=\"round\"/><path d=\"M5.4 5.4 18.6 18.6\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg>",
    coll_yellowbox: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><path d=\"M12 2.6 21 7v10l-9 4.4L3 17V7z\" fill=\"#facc15\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M3 7 12 11.4 21 7M12 11.4v10\" fill=\"none\" stroke=\"#09090d\" stroke-width=\"1.4\"/><path d=\"M12.8 12.6h2.6v3l-1.3-.9-1.3.9z\" fill=\"#dc2626\" stroke=\"#09090d\" stroke-width=\".8\"/></svg>",
    coll_scoop: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\"><rect x=\"2.2\" y=\"6\" width=\"19.6\" height=\"12.4\" rx=\"1\" fill=\"#f97316\" stroke=\"#09090d\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" paint-order=\"stroke fill\"/><path d=\"M5.4 6v12.4M8.6 6v12.4M15.4 6v12.4M18.6 6v12.4M12 6v12.4\" stroke=\"#9a3412\" stroke-width=\"1.2\"/><rect x=\"9.4\" y=\"9.4\" width=\"5.2\" height=\"5.2\" rx=\".6\" fill=\"#fff7ed\" stroke=\"#09090d\" stroke-width=\"1\"/><path d=\"M10.6 12h2.8\" stroke=\"#09090d\" stroke-width=\"1\"/></svg>",
  };

  const HANGER_BADGE = '<span class="pin-hanger" title="Dressing Room"><svg viewBox="0 0 24 24"><path d="M12 8.2V6.9a2 2 0 1 0-2-2" fill="none" stroke="#000" stroke-width="2.8" stroke-linecap="round"/><path d="M12 8.2 3.2 15.4c-.9.7-.4 2.1.8 2.1h16c1.2 0 1.7-1.4.8-2.1z" fill="none" stroke="#000" stroke-width="2.8" stroke-linejoin="round"/></svg></span>';

  let MARKERS = [];
  let PLACES = [];
  let HAIR_STYLES = [];
  let HAIR_COLORS = [];
  let MAKEUP = [];
  let MAKEUP_SALONS = [];
  const MAKEUP_SALON_MAP = new Map();
  let makeupFilter = 'all';
  let drawerMakeupFilter = 'all';
  let NAILS = [];
  let NAIL_SALONS = [];
  let nailsFilter = 'all';
  let drawerNailsFilter = 'all';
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
    savedMakeup: [],
    savedNails: [],
    favClothes: [],
    fits: [],
    customPins: [],
    trackedMarkers: [],
    trackedClothing: [],
    trackedHair: [],
    trackedMagStyles: [],
    trackedUnlocks: [],
    hideCompletedPins: false,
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
    if (typeof SEARCH_INDEX !== 'undefined') SEARCH_INDEX = null;
  }

  const activeLayers = new Set(LAYERS.filter(l => l.defaultOn).map(l => l.id));
  let favoritesOnly = false;
  let dropPinMode = false;
  let highlightedMarkerIds = new Set();
  let activeStoreSub = 'layers';
  let storeDirFilter = 'all';
  let storeDirLimit = 150;
  let collTypeFilter = 'all';
  let collSetFilter = 'all';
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
      el.classList.toggle('pins-far', z <= 2);
      el.classList.toggle('pins-farther', z <= 1);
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

    PinCanvas.init();

    map.on('click', e => {
      if (dropPinMode) {
        openPinModal({ x: Number(e.latlng.lng.toFixed(1)), y: Number(e.latlng.lat.toFixed(1)) });
        setDropPinMode(false);
        return;
      }
      // A tap on a pin opens that pin (handled by the canvas pin layer), not "close panel"
      if (PinCanvas.hit(e.containerPoint)) return;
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
        updateWhenIdle: L.Browser.mobile,
        updateWhenZooming: false,
        keepBuffer: 3,
        errorTileUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
      }
    ).addTo(map);
  }

  // ===== CUSTOM PIN LOGOS =====
  const PIN_ICON_CHOICES = [
    { key: 'star', svg: 'cp_star', label: 'Star', hint: 'Main Pin' },
    { key: 'car', svg: 'cp_car', label: 'Car', hint: 'Saved Car' },
    { key: 'pin', svg: 'cp_pin', label: 'Pushpin', hint: 'Spot' },
    { key: 'money', svg: 'cp_money', label: 'Cash', hint: 'Loot / Money' },
    { key: 'gun', svg: 'cp_gun', label: 'Gun', hint: 'Weapon / Stash' },
    { key: 'house', svg: 'cp_house', label: 'House', hint: 'Base / Spot' },
    { key: 'boat', svg: 'cp_boat', label: 'Boat', hint: 'Boat / Water' },
    { key: 'flag', svg: 'cp_flag', label: 'Flag', hint: 'Waypoint' },
    { key: 'camera', svg: 'cp_camera', label: 'Camera', hint: 'Photo / Secret' },
    { key: 'shirt', svg: 'cp_shirt', label: 'Shirt', hint: 'Outfit / Drip' },
    { key: 'skull', svg: 'cp_skull', label: 'Skull', hint: 'Danger' },
    { key: 'heart', svg: 'cp_heart', label: 'Heart', hint: 'Favorite' },
  ];
  const PIN_ICON_SVG = { star: 'cp_star', car: 'cp_car', pin: 'cp_pin', money: 'cp_money', gun: 'cp_gun', house: 'cp_house', home: 'cp_house', boat: 'cp_boat', flag: 'cp_flag', camera: 'cp_camera', shirt: 'cp_shirt', skull: 'cp_skull', heart: 'cp_heart' };

  // Returns SVG for known logo keys (incl. legacy 'home'); otherwise renders a legacy emoji/text icon as-is.
  function customPinIconHtml(icon) {
    const key = icon || 'pin';
    if (PIN_ICON_SVG[key]) return SVG_ICONS[PIN_ICON_SVG[key]];
    if (SVG_ICONS[key] && !/[^\x20-\x7e]/.test(key)) return SVG_ICONS[key];
    return '<span class="pin-emoji">' + esc(key) + '</span>';
  }

  function renderPinIconGrid(selected) {
    const grid = $('pinIconGrid');
    if (!grid) return;
    const sel = selected || 'star';
    const known = !!PIN_ICON_SVG[sel] || !!PIN_ICON_SVG[sel];
    let html = PIN_ICON_CHOICES.map(c => {
      const active = c.key === sel || (sel === 'home' && c.key === 'house');
      return '<button type="button" class="pin-icon-opt' + (active ? ' active' : '') + '" data-pin-icon="' + c.key + '" role="radio" aria-checked="' + active + '" title="' + c.label + ' · ' + c.hint + '">' +
        '<span class="pin-icon-preview">' + SVG_ICONS[c.svg] + '</span>' +
        '<span class="pin-icon-name">' + c.label + '</span>' +
        '<span class="pin-icon-hint">' + c.hint + '</span>' +
      '</button>';
    }).join('');
    if (!known && sel) {
      html = '<button type="button" class="pin-icon-opt active" data-pin-icon="' + esc(sel) + '" role="radio" aria-checked="true" title="Current icon">' +
        '<span class="pin-icon-preview">' + customPinIconHtml(sel) + '</span><span class="pin-icon-name">Current</span><span class="pin-icon-hint">Saved icon</span></button>' + html;
    }
    grid.innerHTML = html;
    $('pinIconInput').value = sel;
    const updateLabel = () => {
      const v = $('pinIconInput').value;
      const c = PIN_ICON_CHOICES.find(x => x.key === v || (v === 'home' && x.key === 'house'));
      $('pinIconLabel').textContent = c ? c.label + ' · ' + c.hint : 'Saved icon';
    };
    updateLabel();
    grid.querySelectorAll('.pin-icon-opt').forEach(btn => {
      btn.onclick = () => {
        $('pinIconInput').value = btn.dataset.pinIcon;
        grid.querySelectorAll('.pin-icon-opt').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-checked', String(b === btn)); });
        updateLabel();
      };
    });
    syncPinIconPreviewColor();
  }

  function syncPinIconPreviewColor() {
    const grid = $('pinIconGrid');
    if (!grid) return;
    grid.querySelectorAll('.pin-icon-preview').forEach(el => {
      el.style.background = selectedPinColor;
      el.style.setProperty('--pin-bg', selectedPinColor);
    });
  }

  // ===== TRACKER (Mark Done / Picked Up) =====
  const TRACKED_BADGE = '<span class="tracked-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.5 12.5 9.8 17.8 19.8 6.6" fill="none" stroke="#052e16" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 12.5 9.8 17.8 19.8 6.6" fill="none" stroke="#22e06a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  const TRACK_KEYS = { marker: 'trackedMarkers', cloth: 'trackedClothing', mag: 'trackedMagStyles', unlock: 'trackedUnlocks', hair: 'trackedHair' };

  function isTrackedIn(key, id) { return Array.isArray(state[key]) && state[key].includes(id); }
  function isMarkerTracked(id) { return isTrackedIn('trackedMarkers', id); }
  function isClothTracked(id) { return isTrackedIn('trackedClothing', id); }
  function toggleTracked(key, id) {
    if (!Array.isArray(state[key])) state[key] = [];
    const i = state[key].indexOf(id);
    if (i === -1) state[key].push(id); else state[key].splice(i, 1);
    saveState();
    return i === -1;
  }
  function trackedButtonHtml(kind, id, label) {
    const on = isTrackedIn(TRACK_KEYS[kind], id);
    return '<button type="button" class="track-toggle-btn' + (on ? ' done' : '') + '" data-track-kind="' + kind + '" data-track-id="' + esc(id) + '">' +
      '<span class="track-toggle-ico">' + (on ? '✓' : '☐') + '</span>' + (on ? 'Done / Tracked' : (label || 'Mark Done / Tracked')) + '</button>';
  }
  function refreshTrackedViews() {
    renderAllMarkers();
    renderStoresDirectory();
    renderHairPanel();
    renderClothingCatalog();
    renderTrackerPanel();
    updateTrackerBadge();
  }
  function wireTrackedButtons(container, afterMarker) {
    if (!container) return;
    container.querySelectorAll('[data-track-kind]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const kind = btn.dataset.trackKind;
        const on = toggleTracked(TRACK_KEYS[kind], btn.dataset.trackId);
        showToast(on ? '✓ Saved as tracked / done' : 'Removed from tracked');
        if (kind === 'marker' && afterMarker) { renderAllMarkers(); renderStoresDirectory(); renderTrackerPanel(); updateTrackerBadge(); afterMarker(); }
        else refreshTrackedViews();
      };
    });
    container.querySelectorAll('[data-track-mag]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); const on = toggleTracked('trackedMagStyles', btn.dataset.trackMag); showToast(on ? '✓ Style Magazine look marked owned' : 'Unmarked'); refreshTrackedViews(); };
    });
    container.querySelectorAll('[data-track-unlock]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); const on = toggleTracked('trackedUnlocks', btn.dataset.trackUnlock); showToast(on ? '✓ Unlockable marked owned' : 'Unmarked'); refreshTrackedViews(); };
    });
  }

  const TRACKER_GROUPS = [
    { id: 'easter-egg', label: 'Easter Eggs', icon: '🥚' },
    { id: 'strangers-freaks', label: 'Strangers & Freaks', icon: '❓' },
    { id: 'random-event', label: 'NPC Interactions & Random Events', icon: '❗' },
    { id: 'clothing', label: 'Clothing Pickups / Unlocks', icon: '👕' },
    { id: 'gang-hideout', label: 'Gang Hideouts', icon: '🥷' },
    { id: 'style-magazine', label: 'Style Magazines', icon: '📖' },
    { id: 'collectibles', label: 'Collectibles', icon: '🃏' },
    { id: 'other', label: 'Other Locations', icon: '📍' },
  ];
  const CLOTHING_PIN_CATS = ['clothing', 'clothing-sportswear', 'clothing-formal', 'clothing-souvenir', 'clothing-thrift', 'clothing-unlock', 'footwear'];

  // Every trackable thing, normalized: { kind, id, name, group, sub, markerId, thumb, hay }
  function trackerEntries() {
    const out = [];
    for (const m of MARKERS) {
      let group = 'other';
      if (m.category === 'easter-egg') group = 'easter-egg';
      else if (m.category === 'strangers-freaks') group = 'strangers-freaks';
      else if (m.category === 'random-event') group = 'random-event';
      else if (m.category === 'gang-hideout') group = 'gang-hideout';
      else if (m.category === 'style-magazine') group = 'style-magazine';
      else if (m.collectible) group = 'collectibles';
      else if (CLOTHING_PIN_CATS.includes(m.category)) group = 'clothing';
      const meta = layerMeta(m.category);
      out.push({ kind: 'marker', id: m.id, name: m.name, group, cat: m.category, cardSet: m.cardSet || '', sub: m.collectible && m.cardSet ? (meta.label + ' · ' + m.cardSet + (m.cardNo ? ' #' + m.cardNo : '')) : meta.label, markerId: m.id, thumb: m.image || '', color: meta.color, icon: meta.icon,
        hay: (m.name + ' ' + meta.label + ' ' + (m.collectible ? 'collectible ' + (m.cardSet || '') + ' ' + (m.cardName || '') : '') + ' ' + (m.district || '') + ' ' + (m.description || '') + ' ' + (m.mission || '') + ' ' + (m.trigger || '') + ' ' + (m.reward || '')).toLowerCase(),
        done: isMarkerTracked(m.id) });
    }
    for (const it of CLOTHING_ITEMS) {
      out.push({ kind: 'cloth', id: it.id, name: it.name, group: 'clothing', sub: 'Clothing item · ' + it.category, thumb: it.thumb || '', hay: (it.name + ' clothing ' + it.category + ' ' + it.character).toLowerCase(), done: isClothTracked(it.id) });
    }
    for (const u of CLOTH_UNLOCKS) {
      out.push({ kind: 'unlock', id: u.id, name: u.name, group: 'clothing', sub: 'Unlockable clothing · ' + (u.category || ''), thumb: '', hay: (u.name + ' unlock clothing ' + (u.how || '')).toLowerCase(), done: isTrackedIn('trackedUnlocks', u.id) });
    }
    for (const s of MAG_STYLES) {
      out.push({ kind: 'mag', id: s.id, name: s.name, group: 'style-magazine', sub: 'Magazine look · ' + magKindLabel(s), markerId: s.markerId, thumb: (MARKER_MAP.get(s.markerId) || {}).image || '', hay: (s.name + ' magazine ' + s.menu).toLowerCase(), done: isTrackedIn('trackedMagStyles', s.id) });
    }
    return out;
  }

  let trackerStatus = 'all';
  let trackerGroup = 'all';
  let trackerLimit = 80;
  let trackerCollType = 'all';
  let trackerCollSet = 'all';

  function updateTrackerBadge() {
    const b = $('trackerBadge');
    if (!b) return;
    const n = ['trackedMarkers', 'trackedClothing', 'trackedMagStyles', 'trackedUnlocks', 'trackedHair'].reduce((a, k) => a + ((state[k] || []).length), 0);
    b.textContent = n;
    b.classList.toggle('hidden', !n);
  }

  function renderTrackerCollBreakdown(all) {
    const box = $('trackerCollBreakdown');
    if (!box) return;
    if (trackerGroup !== 'collectibles') { box.classList.add('hidden'); box.innerHTML = ''; return; }
    box.classList.remove('hidden');
    const cols = LAYERS.filter(l => l.collectible);
    const coll = all.filter(e => e.group === 'collectibles');
    let html = '<div class="trk-coll-title">🃏 Collectibles by type <span class="trk-coll-hint">(tap a type to filter)</span></div><div class="trk-coll-grid">' +
      '<button type="button" class="trk-coll-type' + (trackerCollType === 'all' ? ' active' : '') + '" data-trk-coll="all"><span>All Collectibles</span><b>' + coll.filter(e => e.done).length + ' / ' + coll.length + '</b></button>' +
      cols.map(l => {
        const list = coll.filter(e => e.cat === l.id);
        const d = list.filter(e => e.done).length;
        const p = list.length ? Math.round(d / list.length * 100) : 0;
        return '<button type="button" class="trk-coll-type' + (trackerCollType === l.id ? ' active' : '') + '" data-trk-coll="' + l.id + '">' +
          '<span class="trk-coll-name"><span class="layer-dot coll-mini" style="background:' + l.color + ';--pin-bg:' + l.color + '">' + SVG_ICONS[l.icon] + '</span>' + esc(l.label) + '</span><b>' + d + ' / ' + list.length + '</b>' +
          '<span class="trk-bar"><span style="width:' + p + '%"></span></span></button>';
      }).join('') + '</div>';
    if (trackerCollType === 'coll-card') {
      const sets = {};
      coll.filter(e => e.cardSet).forEach(e => { (sets[e.cardSet] = sets[e.cardSet] || []).push(e); });
      html += '<div class="trk-coll-title">Card sets</div><div class="chip-row">' +
        '<button type="button" class="chip' + (trackerCollSet === 'all' ? ' active' : '') + '" data-trk-set="all">All sets</button>' +
        Object.keys(sets).sort().map(k => '<button type="button" class="chip' + (trackerCollSet === k ? ' active' : '') + '" data-trk-set="' + esc(k) + '">' + esc(k) + ' ' + sets[k].filter(e => e.done).length + '/' + sets[k].length + '</button>').join('') + '</div>';
    }
    box.innerHTML = html;
    box.querySelectorAll('[data-trk-coll]').forEach(b => { b.onclick = () => { trackerCollType = trackerCollType === b.dataset.trkColl ? 'all' : b.dataset.trkColl; if (trackerCollType !== 'coll-card') trackerCollSet = 'all'; trackerLimit = 80; renderTrackerPanel(); }; });
    box.querySelectorAll('[data-trk-set]').forEach(b => { b.onclick = () => { trackerCollSet = b.dataset.trkSet; trackerLimit = 80; renderTrackerPanel(); }; });
  }

  function renderTrackerPanel() {
    const box = $('trackerList');
    if (!box) return;
    const all = trackerEntries();
    const doneAll = all.filter(e => e.done).length;
    const pct = all.length ? Math.round(doneAll / all.length * 100) : 0;
    $('trackerSummary').innerHTML =
      '<div class="trk-overall"><div class="trk-overall-top"><span>✅ Overall Progress</span><b>' + doneAll + ' / ' + all.length + ' · ' + pct + '%</b></div>' +
      '<div class="trk-bar big"><span style="width:' + pct + '%"></span></div></div>' +
      '<div class="trk-groups">' + TRACKER_GROUPS.map(g => {
        const list = all.filter(e => e.group === g.id);
        const d = list.filter(e => e.done).length;
        const p = list.length ? Math.round(d / list.length * 100) : 0;
        return '<button type="button" class="trk-group' + (trackerGroup === g.id ? ' active' : '') + '" data-trk-group="' + g.id + '">' +
          '<div class="trk-group-top"><span>' + g.icon + ' ' + g.label + '</span><b>' + d + ' / ' + list.length + '</b></div>' +
          '<div class="trk-bar"><span style="width:' + p + '%"></span></div></button>';
      }).join('') + '</div>';
    $('trackerSummary').querySelectorAll('[data-trk-group]').forEach(btn => {
      btn.onclick = () => { trackerGroup = trackerGroup === btn.dataset.trkGroup ? 'all' : btn.dataset.trkGroup; if ($('trackerGroupSelect')) $('trackerGroupSelect').value = trackerGroup; trackerLimit = 80; renderTrackerPanel(); };
    });

    const q = ($('trackerSearch').value || '').trim().toLowerCase();
    renderTrackerCollBreakdown(all);
    let list = all.filter(e => (trackerGroup === 'all' || e.group === trackerGroup) &&
      (trackerGroup !== 'collectibles' || trackerCollType === 'all' || e.cat === trackerCollType) &&
      (trackerGroup !== 'collectibles' || trackerCollSet === 'all' || e.cardSet === trackerCollSet) &&
      (trackerStatus === 'all' || (trackerStatus === 'done' ? e.done : !e.done)) &&
      (!q || e.hay.includes(q)));
    $('trackerCount').textContent = list.length + ' shown';
    const shown = list.slice(0, trackerLimit);
    box.innerHTML = shown.length ? shown.map(e => {
      const meta = TRACKER_GROUPS.find(g => g.id === e.group);
      const thumb = e.thumb
        ? '<img class="hair-thumb" src="' + esc(e.thumb) + '" alt="" loading="lazy" onerror="this.hidden=true">'
        : (e.kind === 'marker' ? '<div class="layer-dot" style="background:' + e.color + ';--pin-bg:' + e.color + '">' + SVG_ICONS[e.icon] + '</div>' : '<div class="layer-dot trk-generic">' + meta.icon + '</div>');
      return '<div class="item-card trk-row' + (e.done ? ' is-tracked' : '') + '">' +
        '<div class="item-card-top">' +
          '<button type="button" class="trk-check' + (e.done ? ' done' : '') + '" data-trk-toggle="' + e.kind + '|' + esc(e.id) + '" title="' + (e.done ? 'Unmark' : 'Mark done') + '">' + (e.done ? '✓' : '') + '</button>' +
          '<span class="trk-thumb-wrap"' + (e.markerId ? ' data-trk-jump="' + esc(e.markerId) + '"' : '') + '>' + thumb + (e.done ? TRACKED_BADGE : '') + '</span>' +
          '<div class="item-info"' + (e.markerId ? ' data-trk-jump="' + esc(e.markerId) + '" style="cursor:pointer"' : '') + '>' +
            '<div class="item-title">' + esc(e.name) + '</div>' +
            '<div class="item-sub"><span>' + meta.icon + ' ' + esc(e.sub) + '</span>' + (e.done ? '<span class="trk-done-label">✓ Done</span>' : '') + '</div>' +
          '</div>' +
          (e.markerId ? '<button type="button" class="sm-btn map-jump" data-trk-jump="' + esc(e.markerId) + '">📍</button>' : '') +
        '</div></div>';
    }).join('') + (list.length > shown.length ? '<button type="button" class="btn-secondary full-width" id="trackerMoreBtn">Show more (' + (list.length - shown.length) + ' left)</button>' : '')
      : '<div class="empty-state">Nothing matches this filter.</div>';

    box.querySelectorAll('[data-trk-toggle]').forEach(btn => {
      btn.onclick = () => {
        const [kind, id] = btn.dataset.trkToggle.split('|');
        const on = toggleTracked(TRACK_KEYS[kind], id);
        showToast(on ? '✓ Saved as tracked / done' : 'Removed from tracked');
        refreshTrackedViews();
      };
    });
    box.querySelectorAll('[data-trk-jump]').forEach(el => { el.onclick = () => jumpToUnlockMarker(el.dataset.trkJump); });
    const more = $('trackerMoreBtn');
    if (more) more.onclick = () => { trackerLimit += 120; renderTrackerPanel(); };
    const hide = $('hideCompletedToggle');
    if (hide) hide.checked = !!state.hideCompletedPins;
  }


  // ===== CANVAS PIN LAYER (fast pan/zoom: pins drawn as cached sprites on one canvas) =====
  const PIN_PAD = 14;            // sprite padding around the 36x46 pin box (badges, shadow, highlight ring)
  const PIN_W = 36, PIN_H = 46;
  const NEEDLE_OUTER = 'M18 45.2C16.2 40.5 2.2 28.6 2.2 17.6a15.8 15.8 0 1 1 31.6 0c0 11-14 22.9-15.8 27.6z';
  const NEEDLE_INNER = 'M18 43.4C16.4 38.9 3.6 27.9 3.6 17.6a14.4 14.4 0 1 1 28.8 0c0 10.3-12.8 21.3-14.4 25.8z';
  const HANGER_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 8.2V6.9a2 2 0 1 0-2-2" fill="none" stroke="#000" stroke-width="2.8" stroke-linecap="round"/><path d="M12 8.2 3.2 15.4c-.9.7-.4 2.1.8 2.1h16c1.2 0 1.7-1.4.8-2.1z" fill="none" stroke="#000" stroke-width="2.8" stroke-linejoin="round"/></svg>';
  const CHECK_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4.5 12.5 9.8 17.8 19.8 6.6" fill="none" stroke="#052e16" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 12.5 9.8 17.8 19.8 6.6" fill="none" stroke="#22e06a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function svgToImage(svg, color, bg) {
    let s = svg;
    if (!/xmlns=/.test(s)) s = s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    s = s.replace(/currentColor/g, color || '#fff');
    s = s.replace(/var\(--pin-bg,\s*([^)]+)\)/g, bg || '$1');
    s = s.replace(/\swidth="16"\sheight="16"/, ' width="64" height="64"');
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    });
  }

  const PinCanvas = {
    canvas: null, ctx: null, items: [], sprites: new Map(), images: new Map(), hover: null,
    tip: null, raf: 0, pad: 256, origin: null, dpr: 1, ready: false, pending: 0,

    init() {
      const pane = map.createPane('pinCanvasPane');
      pane.style.zIndex = '600';
      pane.style.pointerEvents = 'none';
      const c = document.createElement('canvas');
      c.className = 'pin-canvas';
      c.style.position = 'absolute';
      c.style.pointerEvents = 'none';
      pane.appendChild(c);
      this.canvas = c;
      this.ctx = c.getContext('2d');
      const tip = document.createElement('div');
      tip.className = 'leaflet-tooltip leaflet-tooltip-top gta-tip pin-canvas-tip';
      tip.style.display = 'none';
      map.getPane('tooltipPane').appendChild(tip);
      this.tip = tip;
      // During a drag the canvas rides along inside the map pane, so only redraw when the
      // view gets near the edge of the pre-drawn padding (or when the drag ends).
      map.on('move', () => {
        if (!this.origin) return this.schedule();
        const tl = map.containerPointToLayerPoint([0, 0]);
        const dx = tl.x - this.origin.x, dy = tl.y - this.origin.y;
        const m = this.pad * 0.5;
        if (dx < m || dy < m || dx > this.pad * 1.5 || dy > this.pad * 1.5) this.schedule();
      });
      map.on('moveend zoom viewreset resize', () => this.schedule());
      map.on('zoomstart', () => { this.hideTip(); });
      map.on('movestart', () => { this.hideTip(); });
      map.on('click', e => this.onClick(e));
      map.on('mousemove', e => this.onHover(e));
      map.on('mouseout', () => this.hideTip());
      this.ready = true;
    },

    pinScale() {
      const z = map.getZoom();
      if (z <= 1) return window.innerWidth <= 820 ? 0.5 : 0.54;
      if (z <= 2) return 0.66;
      if (z >= 5) return 0.94;
      if (z >= 3) return 0.88;
      return 1;
    },

    schedule() {
      if (this.raf) return;
      this.raf = requestAnimationFrame(() => { this.raf = 0; this.draw(); });
    },

    imageFor(key, svg, color, bg) {
      let e = this.images.get(key);
      if (e) return e;
      e = { img: null, emoji: null };
      this.images.set(key, e);
      if (svg.indexOf('pin-emoji') !== -1) {
        const tmp = document.createElement('div');
        tmp.innerHTML = svg;
        e.emoji = tmp.textContent;
        return e;
      }
      this.pending++;
      svgToImage(svg, color, bg).then(img => { e.img = img; this.pending--; this.schedule(); });
      return e;
    },

    sprite(it) {
      const key = [it.bg, it.iconKey, it.fav ? 1 : 0, it.hanger ? 1 : 0, it.tracked ? 1 : 0, it.pulse ? 1 : 0].join('|');
      const cached = this.sprites.get(key);
      if (cached) return cached;
      const iconEntry = this.imageFor(it.iconKey + '|' + it.bg, it.svg, '#fff', it.bg);
      const hangerEntry = it.hanger ? this.imageFor('__hanger', HANGER_SVG) : null;
      const checkEntry = it.tracked ? this.imageFor('__check', CHECK_SVG) : null;
      const waiting = (!iconEntry.img && iconEntry.emoji === null) || (hangerEntry && !hangerEntry.img) || (checkEntry && !checkEntry.img);
      const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
      const W = PIN_W + PIN_PAD * 2, H = PIN_H + PIN_PAD * 2;
      const cv = document.createElement('canvas');
      cv.width = Math.ceil(W * dpr); cv.height = Math.ceil(H * dpr);
      const g = cv.getContext('2d');
      g.scale(dpr, dpr);
      g.translate(PIN_PAD, PIN_PAD);
      // needle body with drop shadow
      const outer = new Path2D(NEEDLE_OUTER);
      g.save();
      g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 3; g.shadowOffsetY = 2;
      g.fillStyle = it.bg; g.fill(outer);
      g.restore();
      g.lineJoin = 'round';
      g.strokeStyle = '#0a0b12'; g.lineWidth = 1.6; g.stroke(outer);
      g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = 1.3; g.stroke(new Path2D(NEEDLE_INNER));
      if (it.pulse) {
        g.save(); g.strokeStyle = '#00e5ff'; g.lineWidth = 2.5; g.globalAlpha = 0.9; g.stroke(outer); g.restore();
      }
      // logo (centered in the round head: head circle 27px at top 2px)
      const ls = 19 * (it.pulse ? 1.14 : 1);
      const cx = 18, cy = 2 + 13.5;
      g.save();
      if (it.tracked) { g.filter = 'grayscale(1) brightness(0.8)'; g.globalAlpha = 1; }
      if (iconEntry.img) g.drawImage(iconEntry.img, cx - ls / 2, cy - ls / 2, ls, ls);
      else if (iconEntry.emoji !== null) { g.font = '15px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(iconEntry.emoji, cx, cy); }
      g.restore();
      // hanger badge (top-left of head: left -5, top -4 within .gta-pin => x 4.5-5, y 2-4)
      if (hangerEntry && hangerEntry.img) {
        const bx = 4.5 - 5, by = 2 - 4, bs = 16;
        g.save();
        g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 3; g.shadowOffsetY = 1;
        g.beginPath(); g.arc(bx + bs / 2, by + bs / 2, bs / 2, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill();
        g.restore();
        g.drawImage(hangerEntry.img, bx + 2.5, by + 2.5, 11, 11);
        g.beginPath(); g.arc(bx + bs / 2, by + bs / 2, bs / 2 - 1, 0, Math.PI * 2); g.strokeStyle = '#000'; g.lineWidth = 2; g.stroke();
        g.beginPath(); g.arc(bx + bs / 2, by + bs / 2, bs / 2 + 0.5, 0, Math.PI * 2); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 1; g.stroke();
      }
      // favorite star (top-right)
      if (it.fav) {
        const sx = 31.5 - 16 + 6 + 8, sy = 2 - 4 + 8;
        g.beginPath(); g.arc(sx, sy, 8, 0, Math.PI * 2); g.fillStyle = '#ffd166'; g.fill();
        g.strokeStyle = '#111'; g.lineWidth = 1.5; g.stroke();
        g.fillStyle = '#111'; g.font = '900 10px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('★', sx, sy + 0.5);
      }
      // tracked: grey the whole pin, then big green check over the head
      if (it.tracked) {
        g.save();
        g.globalCompositeOperation = 'source-atop';
        g.fillStyle = 'rgba(128,128,128,1)';
        // grayscale already applied to icon; desaturate body via saturation blend
        g.globalCompositeOperation = 'saturation';
        g.fillStyle = '#808080';
        g.fillRect(-PIN_PAD, -PIN_PAD, W, H);
        g.globalCompositeOperation = 'source-atop';
        g.fillStyle = 'rgba(0,0,0,0.28)';
        g.fillRect(-PIN_PAD, -PIN_PAD, W, H);
        g.restore();
        if (checkEntry && checkEntry.img) {
          const cs = 34;
          g.save();
          g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowBlur = 2; g.shadowOffsetY = 1;
          g.drawImage(checkEntry.img, 18 - cs / 2, 15.5 - cs / 2, cs, cs);
          g.restore();
        }
      }
      const sp = { canvas: cv, w: W, h: H };
      if (!waiting) this.sprites.set(key, sp);
      return sp;
    },

    setItems(items) {
      this.items = items;
      this.buildGrid();
      this.schedule();
    },

    buildGrid() {
      // spatial grid in layer pixels at max zoom (7) for hit-testing
      this.grid = new Map();
      const cell = 64;
      for (const it of this.items) {
        const p = map.project([it.y, it.x], 7);
        it.px7 = p.x; it.py7 = p.y;
        const k = Math.floor(p.x / cell) + ',' + Math.floor(p.y / cell);
        let a = this.grid.get(k); if (!a) { a = []; this.grid.set(k, a); }
        a.push(it);
      }
    },

    draw() {
      if (!this.ready) return;
      const size = map.getSize();
      const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
      this.dpr = dpr;
      const W = size.x + this.pad * 2, H = size.y + this.pad * 2;
      if (this.canvas.width !== Math.round(W * dpr) || this.canvas.height !== Math.round(H * dpr)) {
        this.canvas.width = Math.round(W * dpr); this.canvas.height = Math.round(H * dpr);
        this.canvas.style.width = W + 'px'; this.canvas.style.height = H + 'px';
      }
      const topLeft = map.containerPointToLayerPoint([-this.pad, -this.pad]);
      L.DomUtil.setPosition(this.canvas, topLeft);
      this.origin = topLeft;
      const ctx = this.ctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const s = this.pinScale();
      const bounds = map.getBounds().pad(0.35);
      const order = this.items;
      // draw low priority first so highlighted / favorites / custom pins end on top
      for (let pass = 0; pass < 2; pass++) {
        for (const it of order) {
          const top = it.z >= 500;
          if ((pass === 0) === top) continue;
          if (!bounds.contains([it.y, it.x])) continue;
          const p = map.latLngToLayerPoint([it.y, it.x]);
          const sp = this.sprite(it);
          const dx = p.x - topLeft.x - (PIN_W / 2 + PIN_PAD) * s;
          const dy = p.y - topLeft.y - (PIN_H + PIN_PAD) * s;
          ctx.drawImage(sp.canvas, dx, dy, sp.w * s, sp.h * s);
        }
      }
    },

    hit(containerPoint) {
      const s = this.pinScale();
      const lp = map.containerPointToLayerPoint(containerPoint);
      const zoom = map.getZoom();
      const f = Math.pow(2, 7 - zoom);
      let best = null, bestScore = Infinity;
      for (const it of this.items) {
        const p = map.latLngToLayerPoint([it.y, it.x]);
        const dx = lp.x - p.x, dy = lp.y - p.y; // tip at p
        if (Math.abs(dx) > 22 * s + 4 || dy > 6 || dy < -50 * s - 4) continue;
        // inside teardrop? head circle center is ~28px above tip
        const hx = dx, hy = dy + 28.4 * s;
        const inHead = hx * hx + hy * hy <= (17.5 * s + 3) * (17.5 * s + 3);
        const inBody = dy <= 0 && dy >= -46 * s && Math.abs(dx) <= (17.5 * s) * Math.max(0.15, (dy + 46 * s) / (18 * s));
        if (!inHead && !inBody) continue;
        const score = hx * hx + hy * hy - (it.z || 0) * 0.01;
        if (score < bestScore) { bestScore = score; best = it; }
      }
      return best;
    },

    onClick(e) {
      if (dropPinMode) return;
      const it = this.hit(e.containerPoint);
      if (!it) return;
      this.lastHitAt = Date.now();
      this.hideTip();
      if (it.kind === 'custom') openCustomPinDetail(it.id); else openMarkerDetail(it.id);
    },

    onHover(e) {
      if (L.Browser.mobile || (window.matchMedia && window.matchMedia('(hover: none)').matches)) return;
      const it = this.hit(e.containerPoint);
      if (!it) { this.hideTip(); if (this.canvas) map.getContainer().style.cursor = ''; return; }
      map.getContainer().style.cursor = 'pointer';
      if (this.hover !== it) {
        this.hover = it;
        this.tip.innerHTML = it.tip;
        this.tip.style.display = '';
      }
      const tp = map.latLngToLayerPoint([it.y, it.x]);
      const s = this.pinScale();
      this.tip.style.position = 'absolute';
      const w = this.tip.offsetWidth, h = this.tip.offsetHeight;
      L.DomUtil.setPosition(this.tip, L.point(tp.x - w / 2, tp.y - 46 * s - h - 6));
    },

    hideTip() {
      if (this.tip) this.tip.style.display = 'none';
      this.hover = null;
    }
  };

  // ===== MARKER ICONS & RENDERING =====
  const TRACKED_CHECK = '<span class="tracked-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.5 12.5 9.8 17.8 19.8 6.6" fill="none" stroke="#052e16" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 12.5 9.8 17.8 19.8 6.6" fill="none" stroke="#22e06a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  function makeMarkerIcon(cat, isFav, isPulsing, customColor, customIconName) {
    const meta = layerMeta(cat);
    const bg = customColor || meta.color;
    const svg = cat === 'custom-pins' ? customPinIconHtml(customIconName || 'pin') : (SVG_ICONS[customIconName || meta.icon] || SVG_ICONS.pin);
    const cls = 'gta-pin' + (isFav ? ' fav' : '') + (isPulsing ? ' pulse' : '');
    const star = isFav ? '<span class="fav-star">★</span>' : '';
    return L.divIcon({
      className: '',
      iconSize: [36, 46],
      iconAnchor: [18, 46], // sharp needle tip sits exactly on the (x, y) coordinate
      html: '<div class="gta-pin-wrap' + (arguments[6] ? ' is-tracked' : '') + '"><svg class="pin-needle" viewBox="0 0 36 46" aria-hidden="true"><path d="M18 45.2C16.2 40.5 2.2 28.6 2.2 17.6a15.8 15.8 0 1 1 31.6 0c0 11-14 22.9-15.8 27.6z" fill="' + bg + '" stroke="#0a0b12" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 43.4C16.4 38.9 3.6 27.9 3.6 17.6a14.4 14.4 0 1 1 28.8 0c0 10.3-12.8 21.3-14.4 25.8z" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="1.3" stroke-linejoin="round"/></svg><div class="' + cls + (arguments[6] ? ' tracked' : '') + '" style="background:' + bg + ';--pin-bg:' + bg + '">' + svg + star + (arguments[5] ? HANGER_BADGE : '') + '</div>' + (arguments[6] ? TRACKED_CHECK : '') + '</div>'
    });
  }

  function renderAllMarkers() {
    const favSet = new Set(state.favMarkers);
    const trackedSet = new Set(state.trackedMarkers || []);
    const items = [];
    for (const m of MARKERS) {
      const isFav = favSet.has(m.id);
      const isHighlighted = highlightedMarkerIds.has(m.id);
      const isTracked = trackedSet.has(m.id);
      if (isTracked && state.hideCompletedPins && !isHighlighted) continue;
      const show = isHighlighted || (activeLayers.has(m.category) && (!favoritesOnly || isFav));
      if (!show) continue;
      const meta = layerMeta(m.category);
      const typeLabel = m.category === 'haircut' ? (m.salonType || 'Salon') : meta.label;
      let tip = '<div style="font-weight:700">' + esc(m.name) + '</div><div style="font-size:10.5px;color:#98a2bf">' + esc(typeLabel) + (m.district ? ' · ' + esc(m.district) : '') + '</div>';
      if (m.hasDressingRoom === true) tip += '<div style="font-size:10.5px;color:#ffd166">🧥 Dressing Room</div>';
      items.push({
        kind: 'marker', id: m.id, x: m.x, y: m.y,
        bg: meta.color, svg: SVG_ICONS[meta.icon] || SVG_ICONS.pin, iconKey: meta.icon,
        fav: isFav, pulse: isHighlighted, hanger: m.hasDressingRoom === true, tracked: isTracked,
        z: isHighlighted ? 900 : (isFav ? 500 : (m.category === 'haircut' ? 300 : 100)),
        tip
      });
    }
    if (activeLayers.has('custom-pins')) {
      for (const p of state.customPins) {
        const svg = customPinIconHtml(p.icon || 'pin');
        items.push({
          kind: 'custom', id: p.id, x: p.x, y: p.y,
          bg: p.color || '#ff4f8b', svg, iconKey: 'custom:' + (p.icon || 'pin'),
          fav: false, pulse: false, hanger: false, tracked: false, z: 700,
          tip: '<div style="font-weight:700">' + esc(p.name) + '</div><div style="font-size:10.5px;color:#ffd166">Custom Pin · X: ' + p.x + ', Y: ' + p.y + '</div>'
        });
      }
    }
    items.sort((a, b) => (a.z - b.z) || (b.y - a.y));
    PinCanvas.setItems(items);
  }

  function renderCustomPinsOnMap() { renderAllMarkers(); }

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
    document.body.classList.toggle('sidebar-collapsed', collapsed);
    setTimeout(() => map && map.invalidateSize(), 300);
  }

  // ===== STEPS (numbered walkthrough derived from verified source text) =====
  const STEPS_CATS = ['story-location', 'strangers-freaks', 'easter-egg', 'random-event', 'coll-waink-peewee'];
  function splitSentences(text) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    if (!t) return [];
    return t.split(/(?<=[.!?])\s+(?=[A-Z0-9"'“(])|;\s+(?=[A-Z])/).map(s => s.trim()).filter(Boolean);
  }
  function buildSteps(m) {
    if (Array.isArray(m.steps) && m.steps.length) return m.steps;
    const where = (m.district || 'Leonida') + (m.county ? ', ' + m.county + ' County' : '');
    let src = '';
    if (m.category === 'story-location') src = m.storyNote || m.description || '';
    else src = m.trigger || m.description || '';
    src = String(src).replace(/;\s*(Unlocked|Missable):[^;]*/gi, '').trim();
    let steps = splitSentences(src);
    // drop pure source-credit / meta sentences
    steps = steps.filter(s => !/^(GTABase|Source|Members? report that it is not)/i.test(s) || s.length > 60);
    if (steps.length <= 1) {
      const only = steps[0] || '';
      const go = 'Head to ' + m.name.replace(/^Easter Egg:\s*/i, '') + ' in ' + where + ' (X: ' + m.x + ', Y: ' + m.y + ').';
      steps = only ? [go, only] : [go];
    }
    if (steps.length > 8) {
      // merge overflow into the last step so the list stays scannable
      steps = steps.slice(0, 7).concat([steps.slice(7).join(' ')]);
    }
    return steps;
  }
  function buildStepsSection(m) {
    if (!STEPS_CATS.includes(m.category) && !(Array.isArray(m.steps) && m.steps.length)) return '';
    const steps = buildSteps(m);
    if (!steps.length) return '';
    const meta = layerMeta(m.category);
    return (
      '<div class="steps-card" style="border-color:' + meta.color + '66">' +
        '<div class="steps-head"><span>📋 STEPS</span><span class="steps-count">' + steps.length + ' step' + (steps.length === 1 ? '' : 's') + '</span></div>' +
        '<ol class="steps-list">' + steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' +
      '</div>'
    );
  }

  // ===== LEFT PANEL DETAIL VIEW =====
  function openMarkerDetail(id) {
    const m = MARKER_MAP.get(id);
    if (!m) return;
    if (!activeLayers.has(m.category)) {
      activeLayers.add(m.category);
      renderLayerList();
      renderAllMarkers();
    }
    setSidebarCollapsed(false);
    flyToMarker(m.x, m.y, 4);

    const isFav = state.favMarkers.includes(m.id);
    const meta = layerMeta(m.category);
    const heroImg = m.imageFull || m.image;

    let extraHtml = '';
    if (m.category === 'haircut') extraHtml = buildSalonDrawerSection(m);
    else if ((m.category.startsWith('clothing') && m.category !== 'clothing-unlock') || m.category === 'footwear') extraHtml = buildClothingStoreDrawerSection(m);
    else if (m.category === 'gun-store') extraHtml = buildGunStoreDrawerSection(m);
    else if (m.category === 'robbery') extraHtml = buildRobberyDrawerSection(m);
    else if (m.category === 'story-location') extraHtml = buildStoryDrawerSection(m);
    else if (m.category === 'safehouse') extraHtml = buildSafehouseDrawerSection(m);
    else if (m.category === 'gang-hideout') extraHtml = buildGangHideoutDrawerSection(m);
    else if (m.category === 'easter-egg' || m.category === 'strangers-freaks' || m.category === 'random-event') extraHtml = buildSecretsDrawerSection(m);
    else if (m.collectible) extraHtml = buildCollectibleDrawerSection(m);
    if (m.category === 'style-magazine' || m.category === 'clothing-unlock' || UNLOCKS_BY_MARKER.has(m.id)) extraHtml += buildUnlockMarkerDrawerSection(m);
    if (m.eggLinks || m.cardLinks || m.extraPhotos) extraHtml += buildEggCardLinksSection(m);
    extraHtml += buildStepsSection(m);

    $('drawerContent').innerHTML =
      '<div class="drawer-hero">' +
        (heroImg ? '<img src="' + esc(heroImg) + '" alt="' + esc(m.name) + '" onerror="this.hidden=true">' : '') +
        '<div class="drawer-hero-grad"></div>' +
        '<div class="drawer-hero-badges">' +
          '<span class="tag" style="background:' + meta.color + ';color:#fff">' + esc(m.salonType || (m.chapter ? m.chapter + ' Safehouse' : '') || (m.gang ? m.gang : '') || m.robberyType || m.storyType || (m.stockTier ? m.stockTier + ' Guns' : '') || m.venueType || meta.label) + '</span>' +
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
        trackedButtonHtml('marker', m.id, 'Mark Done / Tracked') +
        extraHtml +
      '</div>';

    $('detailDrawer').classList.remove('hidden');

    $('drawerFavBtn').onclick = () => { toggleFavMarker(m.id); openMarkerDetail(m.id); };
    wireTrackedButtons($('drawerContent'), () => openMarkerDetail(m.id));
    $('drawerCoordsBtn').onclick = () => {
      navigator.clipboard?.writeText('X: ' + m.x + ', Y: ' + m.y).catch(() => {});
      showToast('Copied X: ' + m.x + ', Y: ' + m.y);
    };

    if (m.category === 'haircut') wireSalonDrawerEvents(m);
    if ((m.category.startsWith('clothing') && m.category !== 'clothing-unlock') || m.category === 'footwear') wireStoreDrawerEvents(m);
    wireUnlockMarkerDrawer(m);
    wireJumpButtons($('drawerContent'));
  }

  function buildGunStoreDrawerSection(m) {
    const tierColors = { Expanded: '#22c55e', Hunting: '#f59e0b', Standard: '#38bdf8', Limited: '#94a3b8' };
    const tc = tierColors[m.stockTier] || '#38bdf8';
    const ex = m.exclusiveWeapons || [];
    const am = m.amenities || [];
    return (
      '<div class="divider"></div>' +
      '<div class="intel-card">' +
        '<div class="intel-head"><span>🔫 Ammu-Nation Inventory</span><span class="tag" style="background:' + tc + '28;color:' + tc + ';border:1px solid ' + tc + '55">' + esc(m.stockTier || 'Standard') + ' Stock</span></div>' +
        (am.length ? '<div class="intel-chips">' + am.map(a => '<span class="intel-chip">' + esc(a) + '</span>').join('') + '</div>' : '') +
        (m.stockNote ? '<p class="intel-note">' + esc(m.stockNote) + '</p>' : '') +
        '<div class="intel-subhead">Store-Exclusive Unique Weapon' + (ex.length === 1 ? '' : 's') + '</div>' +
        (ex.length
          ? '<ul class="gun-exclusive-list">' + ex.map(w => '<li>★ ' + esc(w) + '</li>').join('') + '</ul>'
          : '<p class="intel-note">No store-exclusive unique weapon confirmed yet — check the display cases in-game.</p>') +
      '</div>'
    );
  }

  function buildRobberyDrawerSection(m) {
    const rows = [];
    if (m.robberyType) rows.push('<div class="rob-stat"><span>Type</span><b>' + esc(m.robberyType) + '</b></div>');
    if (m.security) rows.push('<div class="rob-stat"><span>Security</span><b>' + esc(m.security) + '</b></div>');
    if (m.takeValue) rows.push('<div class="rob-stat"><span>Take Value</span><b class="take-val">' + esc(m.takeValue) + '</b></div>');
    if (m.unlocked) rows.push('<div class="rob-stat"><span>Unlocks</span><b>' + esc(m.unlocked) + '</b></div>');
    if (!rows.length) return '';
    return (
      '<div class="divider"></div>' +
      '<div class="intel-card">' +
        '<div class="intel-head"><span>💰 Robbery Intel</span></div>' +
        '<div class="rob-grid">' + rows.join('') + '</div>' +
      '</div>'
    );
  }

  function buildGangHideoutDrawerSection(m) {
    const vals = m.valuables || [];
    const codes = m.safeCodes || [];
    const stats = [];
    if (m.gang) stats.push('<div class="rob-stat"><span>Gang</span><b>' + esc(m.gang) + '</b></div>');
    if (m.security) stats.push('<div class="rob-stat"><span>Security</span><b>' + esc(m.security) + '</b></div>');
    if (m.takeValue) stats.push('<div class="rob-stat"><span>Take / Sell Value</span><b class="take-val">' + esc(m.takeValue) + '</b></div>');
    return (
      '<div class="divider"></div>' +
      '<div class="intel-card">' +
        '<div class="intel-head"><span>💀 Gang Hideout Intel</span>' +
        (m.gang ? '<span class="tag" style="background:rgba(185,28,28,0.28);color:#fca5a5;border:1px solid rgba(248,113,113,0.45)">' + esc(m.gang) + '</span>' : '') + '</div>' +
        (stats.length ? '<div class="rob-grid">' + stats.join('') + '</div>' : '') +
        (codes.length
          ? '<div class="intel-subhead">🔐 Safe / Door Code' + (codes.length === 1 ? '' : 's') + '</div><ul class="safe-code-list">' + codes.map(c => '<li>🔑 ' + esc(c) + '</li>').join('') + '</ul>'
          : '') +
        (vals.length
          ? '<div class="intel-subhead">💎 Key Valuables</div><ul class="gun-exclusive-list">' + vals.map(v => '<li>★ ' + esc(v) + '</li>').join('') + '</ul>'
          : '') +
      '</div>'
    );
  }

  function buildSecretsDrawerSection(m) {
    const isEgg = m.category === 'easter-egg';
    const isRnd = m.category === 'random-event';
    const stats = [];
    const add = (label, val, cls) => { if (val) stats.push('<div class="rob-stat"><span>' + label + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(val) + '</b></div>'); };
    add('Character', m.character);
    add(isRnd ? 'Availability' : (isEgg ? 'Available' : 'Chapter / Unlock'), m.unlockChapter);
    add('Time of Day / Weather', m.timeOfDay);
    const steps = (m.triggerSteps || []);
    return (
      '<div class="divider"></div>' +
      '<div class="intel-card secrets-card ' + (isEgg ? 'egg-card' : (isRnd ? 'rnd-card' : 'sf-card')) + '">' +
        '<div class="intel-head"><span>' + (isEgg ? '🥚 Easter Egg Intel' : (isRnd ? '❗ Random Event Intel' : '❓ Strangers &amp; Freaks Intel')) + '</span>' +
        (m.intelType ? '<span class="tag" style="background:' + (isEgg ? 'rgba(163,230,53,0.2);color:#d9f99d;border:1px solid rgba(190,242,100,0.45)' : (isRnd ? 'rgba(13,148,136,0.28);color:#99f6e4;border:1px solid rgba(45,212,191,0.5)' : 'rgba(139,92,246,0.25);color:#ddd6fe;border:1px solid rgba(167,139,250,0.5)')) + '">' + esc((isEgg || isRnd) ? m.intelType : (m.mission || 'Side Mission')) + '</span>' : '') + '</div>' +
        (stats.length ? '<div class="rob-grid">' + stats.join('') + '</div>' : '') +
        (m.characterNote ? '<p class="intel-note secrets-note">' + esc(m.characterNote) + '</p>' : '') +
        (m.trigger
          ? '<div class="intel-subhead">' + (isEgg ? '🔎 How to Find / Trigger' : (isRnd ? '🔎 What Happens / How to Trigger' : '▶️ How to Start / Trigger')) + '</div><p class="intel-note secrets-trigger">' + esc(m.trigger) + '</p>'
          : '') +
        (m.reward
          ? '<div class="intel-subhead">🎁 ' + (isEgg ? 'What It Gives' : 'Reward') + '</div><p class="intel-note secrets-reward">' + esc(m.reward) + '</p>'
          : '') +
        ((m.morePhotos || []).length ? '<div class="intel-subhead">📷 More Photos</div><div class="eggcard-photos">' + m.morePhotos.map(p =>
          '<figure class="eggcard-photo"><span data-lightbox="' + esc(p.full) + '" data-lb-title="' + esc(p.caption || m.name) + '" title="Click to enlarge">' +
          '<img src="' + esc(p.thumb || p.full) + '" alt="' + esc(p.caption || m.name) + '" loading="lazy" onerror="this.hidden=true"></span>' +
          '<figcaption>' + esc(p.caption || '') + '</figcaption></figure>').join('') + '</div>' : '') +
        (!m.character && !m.timeOfDay ? '<p class="intel-note secrets-muted">Character &amp; time-of-day requirements: none documented.</p>' : '') +
      '</div>'
    );
  }

  const COLL_HINTS = {
    'card': 'Trading card — pick it up to add it to its set in your collection.',
    'meteorite': 'Meteorite fragment — many are underwater; dive or use the submersible / scuba gear.',
    'hidden-package': 'Hidden Package — drugs, cash or other stash hidden around Leonida.',
    'cocaine-flamingo': 'Cocaine Flamingo — destroy the flamingo lawn ornament to reveal the cocaine inside.',
    'treasure': "Kenton's Treasure — dive at the wreck and dig it up with the metal detector.",
    'doubloon': 'Gold Doubloon — usually underwater on the sea floor; use the metal detector.',
    'shipwreck': "Kenton's Dive Site — a shipwreck linked to Kenton's treasure hunts.",
    'underwater': 'Underwater Discovery — dive to find it.',
    'ahol-street-art': 'Ahol Street Art — a piece of Ahol street art to find.',
    'mural': '1010 Mural — stand on the mark on the sidewalk and take a photo with your phone.',
    'luxury-watch': 'Luxury Watch — a valuable watch to pick up.',
    'magazine': 'Magazine, Book or Comic to collect.',
    'message-bottle': 'Message in a Bottle — shoot the bottle.',
    'book-swap': 'Book Swap location.',
    'playlist': 'Unique Playlist — find the poster to unlock the playlist.',
    'waink-landmark': 'WAiNK Landmark — scan it with the WAiNK app.',
    'waink-curiosity': 'WAiNK Curiosity — scan it with the WAiNK app.',
    'waink-sculpture': 'WAiNK Sculpture — scan it with the WAiNK app.',
    'waink-peewee': 'WAiNK Peewees Billboard — open the Peewees post on Snapmatic first, then scan the billboard.',
    'waink-noflusher': 'WAiNK No Flusher Tag — scan the tag on the sidewalk with WAiNK.',
    'yellow-loot-box': 'Yellow Loot Box — random contents (a card, cash, jewelry...).',
    'scoop-container': 'SCOOP Container / Crate — break it open for random contents.',
  };

  function buildCollectibleDrawerSection(m) {
    const meta = layerMeta(m.category);
    const same = MARKERS.filter(x => x.category === m.category);
    const doneSame = same.filter(x => isMarkerTracked(x.id)).length;
    const stats = [];
    const add = (label, val, cls) => { if (val) stats.push('<div class="rob-stat"><span>' + label + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(val) + '</b></div>'); };
    add('Collectible Type', m.collLabel);
    if (m.cardSet) add('Card Set', m.cardSet);
    if (m.cardName) add('Card', m.cardName);
    if (m.cardNo) add('Card Number', '#' + m.cardNo + (m.cardSetSize ? ' of ' + m.cardSetSize : ''));
    if (m.cardVariant) add('Variant', m.cardVariant);
    add('District', (m.district || 'Leonida') + (m.county ? ' · ' + m.county + ' County' : ''));
    add('Coordinates', 'X: ' + m.x + ', Y: ' + m.y);
    if (m.depth) add('Depth', m.depth);
    if (m.site) add('Dive Site', m.site);
    if (m.unlock) add('Available', m.unlock);
    if (m.shotBy) add('Photo by', m.shotBy);
    let setProg = '';
    if (m.cardSet) {
      const set = MARKERS.filter(x => x.cardSet === m.cardSet);
      const d = set.filter(x => isMarkerTracked(x.id)).length;
      setProg = '<div class="coll-prog"><div class="trk-group-top"><span>🃏 ' + esc(m.cardSet) + ' set</span><b>' + d + ' / ' + set.length + '</b></div><div class="trk-bar"><span style="width:' + (set.length ? Math.round(d / set.length * 100) : 0) + '%"></span></div></div>';
    }
    const hint = !m.description ? COLL_HINTS[m.collType] : '';
    return (
      '<div class="divider"></div>' +
      '<div class="intel-card coll-card-intel" style="border-color:' + meta.color + '66">' +
        '<div class="intel-head"><span class="coll-head-ico layer-dot" style="background:' + meta.color + ';--pin-bg:' + meta.color + '">' + (SVG_ICONS[meta.icon] || '') + '</span><span>Collectible Intel</span>' +
        '<span class="tag" style="background:' + meta.color + '33;color:#fff;border:1px solid ' + meta.color + '88">' + esc(m.collLabel) + '</span></div>' +
        '<div class="rob-grid">' + stats.join('') + '</div>' +
        (m.description ? '<div class="intel-subhead">📍 Description / Directions</div><p class="intel-note secrets-trigger">' + esc(m.description) + '</p>'
                       : '<div class="intel-subhead">📍 Description / Directions</div><p class="intel-note secrets-muted">No extra directions documented yet. ' + esc(hint || '') + '</p>') +
        (m.reward ? '<div class="intel-subhead">🎁 Reward</div><p class="intel-note secrets-reward">' + esc(m.reward) + '</p>' : '') +
        setProg +
        '<div class="coll-prog"><div class="trk-group-top"><span>' + esc(m.collLabel) + ' collected</span><b>' + doneSame + ' / ' + same.length + '</b></div><div class="trk-bar"><span style="width:' + (same.length ? Math.round(doneSame / same.length * 100) : 0) + '%"></span></div></div>' +
      '</div>'
    );
  }

  // Cross-links + extra location photos for Collectible Cards tied to Easter Eggs
  function buildEggCardLinksSection(m) {
    const links = [];
    (m.eggLinks || []).forEach(l => links.push(Object.assign({ kind: 'egg' }, l)));
    (m.cardLinks || []).forEach(l => links.push(Object.assign({ kind: 'card' }, l)));
    const photos = m.extraPhotos || [];
    if (!links.length && !photos.length && !m.eggCardNote) return '';
    return (
      '<div class="divider"></div>' +
      '<div class="intel-card eggcard-card">' +
        '<div class="intel-head"><span>' + (m.category === 'easter-egg' ? '🃏 Collectible Card in this Easter Egg' : '🥚 Easter Egg Collectible Card') + '</span></div>' +
        (m.eggCardNote ? '<p class="intel-note secrets-trigger">' + esc(m.eggCardNote) + '</p>' : '') +
        (photos.length ? '<div class="eggcard-photos">' + photos.map(p =>
          '<figure class="eggcard-photo"><span data-lightbox="' + esc(p.full) + '" data-lb-title="' + esc(p.caption || m.name) + '" title="Click to enlarge">' +
          '<img src="' + esc(p.thumb || p.full) + '" alt="' + esc(p.caption || m.name) + '" loading="lazy" onerror="this.hidden=true"></span>' +
          '<figcaption>' + esc(p.caption || '') + '</figcaption></figure>').join('') + '</div>' : '') +
        links.map(l => {
          const t = MARKER_MAP.get(l.id);
          return '<div class="eggcard-link">' +
            (t && t.image ? '<img src="' + esc(t.image) + '" alt="" loading="lazy" onerror="this.hidden=true">' : '') +
            '<div class="eggcard-link-info"><div class="eggcard-link-title">' + (l.kind === 'egg' ? '🥚 ' : '🃏 ') + esc(l.label) + '</div>' +
            (l.note ? '<div class="eggcard-link-note">' + esc(l.note) + '</div>' : '') +
            (t ? '<div class="eggcard-link-note">' + esc(t.district || 'Leonida') + ' · X: ' + t.x + ', Y: ' + t.y + '</div>' : '') + '</div>' +
            '<button type="button" class="sm-btn map-jump" data-jump-marker="' + esc(l.id) + '">📍 ' + (l.kind === 'egg' ? 'Go to Easter Egg' : 'Go to Card') + '</button>' +
          '</div>';
        }).join('') +
      '</div>'
    );
  }

  function buildSafehouseDrawerSection(m) {
    const am = m.amenities || [];
    return (
      '<div class="divider"></div>' +
      '<div class="intel-card">' +
        '<div class="intel-head"><span>🏠 Story Safehouse</span>' +
        (m.chapter ? '<span class="tag" style="background:rgba(16,185,129,0.22);color:#34d399;border:1px solid rgba(16,185,129,0.45)">' + esc(m.chapter) + '</span>' : '') + '</div>' +
        (m.unlockHow ? '<p class="intel-note"><b>Unlock:</b> ' + esc(m.unlockHow) + '</p>' : '') +
        (am.length ? '<div class="intel-subhead">Safehouse Amenities</div><div class="intel-chips">' + am.map(a => '<span class="intel-chip">' + esc(a) + '</span>').join('') + '</div>' : '') +
        (m.safehouseNote ? '<p class="intel-note">' + esc(m.safehouseNote) + '</p>' : '') +
      '</div>'
    );
  }

  function buildStoryDrawerSection(m) {
    if (!m.storyType && !m.unlocked && !m.storyNote) return '';
    return (
      '<div class="divider"></div>' +
      '<div class="intel-card">' +
        '<div class="intel-head"><span>⭐ Story Mode Location</span>' +
        (m.storyChapter ? '<span class="tag gold story-chapter-badge">' + esc(m.storyChapter) + '</span>' : (m.storyType ? '<span class="tag gold">' + esc(m.storyType) + '</span>' : '')) + '</div>' +
        (m.storyType ? '<p class="intel-note"><b>Type:</b> ' + esc(m.storyType) + '</p>' : '') +
        (m.storyNote
          ? '<div class="story-note"><div class="story-note-title">📖 Story Encounter</div><p>' + esc(m.storyNote) + '</p></div>'
          : (m.unlocked ? '<p class="intel-note">Story appearance / unlock: <b>' + esc(m.unlocked) + '</b></p>' : '')) +
      '</div>'
    );
  }


  // ===== GTAFITS-STYLE SAMPLE CARDS (hairstyles, hair colors) =====
  function fitStyleCardHtml(s, opts) {
    opts = opts || {};
    const saved = state.savedHair.includes(s.id);
    const whereText = s.salons.length ? s.salons.join(', ') : 'Every salon (18)';
    const salonCount = s.salons.length ? s.salons.length + (s.salons.length === 1 ? ' salon' : ' salons') : 'All 18 salons';
    return (
      '<div class="fit-card">' +
        '<div class="fit-preview" data-lightbox="' + esc(s.thumb) + '" data-lb-title="' + esc(s.name) + '" data-lb-kind="hair" title="Click to zoom in">' +
          '<img class="fit-img" src="' + esc(s.thumb) + '" alt="' + esc(s.name) + '" loading="lazy" decoding="async" onerror="this.hidden=true">' +
          '<button class="fit-save heart-btn ' + (saved ? 'active' : '') + '" data-save-hair="' + s.id + '" title="Favorite hairstyle">' + (saved ? '&#9829;' : '&#9825;') + '</button>' +
        '</div>' +
        '<div class="fit-name">' + esc(s.name) + '</div>' +
        '<div class="fit-meta">' + locChipHtml('hair', s.id, salonCount) + '<span class="price-tag">$' + s.price + '</span></div>' +
        '<div class="fit-tags"><span class="tag ' + s.character + '">' + esc(s.character) + '</span><span class="tag">' + esc(s.type) + '</span></div>' +
        alsoAvailableHtml('hair', s.id) +
        (opts.showWhere ? '<div class="fit-where loc-where" data-loc-kind="hair" data-loc-id="' + esc(s.id) + '" role="button" tabindex="0" title="See salon locations">' + esc(whereText) + (s.photoVariant ? ' · Photo: ' + esc(s.photoVariant) : '') + '</div>' : '') +
        (opts.showMap ? '<div class="fit-actions"><button class="sm-btn primary" data-locate-hair="' + s.id + '">Show on Map</button></div>' : '') +
      '</div>'
    );
  }

  function fitColorCardHtml(c, opts) {
    opts = opts || {};
    const saved = state.savedColors.includes(c.id);
    const img = c.thumb
      ? '<img class="fit-img fit-swatch-img" src="' + esc(c.thumb) + '" alt="' + esc(c.name) + ' swatch" loading="lazy" decoding="async" onerror="this.hidden=true">'
      : '<div class="fit-swatch-fallback" style="background:' + c.swatch + '"></div>';
    return (
      '<div class="fit-card fit-color-card">' +
        '<div class="fit-preview"' + (c.thumb ? ' data-lightbox="' + esc(c.thumb) + '" data-lb-title="' + esc(c.name) + '" data-lb-kind="hair" title="Click to zoom in"' : '') + '>' +
          img +
          '<button class="fit-save heart-btn ' + (saved ? 'active' : '') + '" data-save-color="' + c.id + '" title="Favorite hair color">' + (saved ? '&#9829;' : '&#9825;') + '</button>' +
        '</div>' +
        '<div class="fit-name">' + esc(c.name) + '</div>' +
        '<div class="fit-meta">' + locChipHtml('color', c.id, c.salon === 'Every salon' ? 'All 18 salons' : c.salon) + '<span class="price-tag">$' + c.price + '</span></div>' +
        '<div class="fit-tags"><span class="tag ' + c.character.toLowerCase() + '">' + esc(c.character) + '</span><span>' + (c.salon === 'Every salon' ? 'Standard' : 'Salon Exclusive') + '</span></div>' +
        alsoAvailableHtml('color', c.id) +
        (opts.showMap ? '<div class="fit-actions"><button class="sm-btn primary" data-locate-color="' + c.id + '">Show Salon on Map</button></div>' : '') +
      '</div>'
    );
  }

  function buildSalonDrawerSection(salon) {
    const styles = HAIR_STYLES.filter(s => s.salons.length === 0 || s.salons.includes(salon.name));
    const colors = HAIR_COLORS.filter(c => c.salon === 'Every salon' || c.salon === salon.name);
    const makeup = MAKEUP.filter(mk => mk.salons.includes(salon.id));
    const nails = NAILS.filter(nl => nl.salons.includes(salon.id));
    return (
      '<div class="divider"></div>' +
      '<div class="sub-tabs" id="drawerSalonTabs">' +
        '<button class="sub-tab active" data-dsub="styles">Hairstyles (' + styles.length + ')</button>' +
        '<button class="sub-tab" data-dsub="colors">Hair Colors (' + colors.length + ')</button>' +
        '<button class="sub-tab" data-dsub="magazines">📖 Magazines (' + MAG_STYLES.length + ')</button>' +
        '<button class="sub-tab" data-dsub="makeup">💄 Makeup (' + makeup.length + ')</button>' +
        '<button class="sub-tab" data-dsub="nails">💅 Nails (' + nails.length + ')</button>' +
      '</div>' +
      '<button class="mag-section-link" data-salon-mag-link="1"><span>📖 Style Magazines (Unlockable Styles) — ' + MAG_STYLES.length + ' looks unlocked by scanning magazines</span><span>›</span></button>' +
      '<div id="drawerSalonFilter" class="filter-bar">' +
        '<input id="drawerHairSearch" type="search" placeholder="Filter styles at ' + esc(salon.name) + '..." />' +
        '<div class="chip-row hidden" id="drawerMakeupChips"></div>' +
        '<div class="chip-row hidden" id="drawerNailsChips"></div>' +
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
    drawerMakeupFilter = 'all';
    drawerNailsFilter = 'all';

    const magLink = $('detailDrawer').querySelector('[data-salon-mag-link]');
    if (magLink) magLink.onclick = () => { dsub = 'magazines'; syncSalonTabs(); renderList(); };
    const syncSalonTabs = () => {
      $('drawerSalonTabs').querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('active', b.dataset.dsub === dsub));
      $('drawerHairChar').classList.toggle('hidden', dsub === 'colors' || dsub === 'makeup' || dsub === 'nails');
      $('drawerMakeupChips').classList.toggle('hidden', dsub !== 'makeup');
      if (dsub === 'makeup') $('drawerMakeupChips').innerHTML = makeupChipsHtml(drawerMakeupFilter, 'data-mkf');
      $('drawerNailsChips').classList.toggle('hidden', dsub !== 'nails');
      if (dsub === 'nails') $('drawerNailsChips').innerHTML = nailsChipsHtml(drawerNailsFilter, 'data-nlf');
      $('drawerHairSearch').placeholder = dsub === 'magazines' ? 'Search magazine styles or locations...' : (dsub === 'makeup' ? 'Search makeup at ' + salon.name + '...' : (dsub === 'nails' ? 'Search nails at ' + salon.name + '...' : 'Filter styles at ' + salon.name + '...'));
      if (magLink) magLink.classList.toggle('hidden', dsub === 'magazines' || dsub === 'makeup' || dsub === 'nails');
    };

    const renderList = () => {
      LOC_CONTEXT = salon.id;
      const box = $('drawerSalonList');
      box.classList.toggle('fit-grid', dsub !== 'magazines');
      box.classList.toggle('card-list', dsub === 'magazines');
      if (dsub === 'magazines') {
        box.innerHTML = MAG_INTRO + magFilterChipsHtml('drawerMagChips') + renderMagazineListHtml(charF, q, true);
        wireMagFilterChips(box, renderList);
        wireJumpButtons(box);
        wireTrackedButtons(box);
      } else if (dsub === 'nails') {
        const all = NAILS.filter(nl => nl.salons.includes(salon.id));
        const list = all.filter(nl => nailsMatchesFilter(nl, drawerNailsFilter) && nailsMatchesQuery(nl, q));
        box.innerHTML = all.length
          ? '<div class="makeup-note">💅 ' + list.length + ' of ' + all.length + ' manicures at ' + esc(salon.name) + '</div>' +
            (list.map(nl => fitNailCardHtml(nl, { showWhere: false })).join('') || '<div class="empty-state">No manicures match that filter.</div>')
          : '<div class="empty-state">No manicures listed for ' + esc(salon.name) + '.</div>';
        wireNailCards(box, renderList);
        $('drawerNailsChips').querySelectorAll('[data-nlf]').forEach(btn => {
          btn.onclick = () => { drawerNailsFilter = btn.dataset.nlf; syncSalonTabs(); renderList(); };
        });
      } else if (dsub === 'makeup') {
        const all = MAKEUP.filter(mk => mk.salons.includes(salon.id));
        const list = all.filter(mk => makeupMatchesFilter(mk, drawerMakeupFilter) && makeupMatchesQuery(mk, q));
        box.innerHTML = all.length
          ? '<div class="makeup-note">💄 ' + list.length + ' of ' + all.length + ' makeup looks at ' + esc(salon.name) + '</div>' +
            (list.map(mk => fitMakeupCardHtml(mk, { showWhere: false })).join('') || '<div class="empty-state">No makeup looks match that filter.</div>')
          : '<div class="empty-state">No makeup listed for ' + esc(salon.name) + '.</div>';
        wireMakeupCards(box, renderList);
        $('drawerMakeupChips').querySelectorAll('[data-mkf]').forEach(btn => {
          btn.onclick = () => { drawerMakeupFilter = btn.dataset.mkf; syncSalonTabs(); renderList(); };
        });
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
          return fitStyleCardHtml(s, { salonPanel: true });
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
          return fitColorCardHtml(c);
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
      LOC_CONTEXT = store.id;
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

  function collectiblesHeaderHtml(counts) {
    const cols = LAYERS.filter(l => l.collectible);
    const total = cols.reduce((a, l) => a + (counts[l.id] || 0), 0);
    const on = cols.filter(l => activeLayers.has(l.id)).length;
    return '<div class="layer-group-head"><span>🃏 Collectibles <b>' + total + '</b></span>' +
      '<button type="button" class="mini-link" data-coll-all="1">' + (on === cols.length ? 'Hide all' : 'Show all') + '</button></div>';
  }

  // ===== STORES & LAYERS =====
  function renderLayerList() {
    const counts = {};
    for (const m of MARKERS) counts[m.category] = (counts[m.category] || 0) + 1;
    counts['custom-pins'] = state.customPins.length;

    let collHeaderDone = false;
    $('layerList').innerHTML = LAYERS.map(l => {
      const on = activeLayers.has(l.id);
      return (l.collectible && !collHeaderDone ? (collHeaderDone = true, collectiblesHeaderHtml(counts)) : '') + (
        '<div class="layer-item ' + (on ? '' : 'off') + '" data-layer="' + l.id + '">' +
          '<div class="layer-dot" style="background:' + l.color + ';--pin-bg:' + l.color + '">' + SVG_ICONS[l.icon] + '</div>' +
          '<span class="layer-name">' + l.label + '</span>' +
          '<span class="layer-cnt">' + (counts[l.id] || 0) + '</span>' +
        '</div>'
      );
    }).join('');

    $('layerList').querySelectorAll('[data-coll-all]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const ids = LAYERS.filter(l => l.collectible).map(l => l.id);
        const allOn = ids.every(id => activeLayers.has(id));
        ids.forEach(id => allOn ? activeLayers.delete(id) : activeLayers.add(id));
        renderLayerList(); renderAllMarkers();
      };
    });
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

  function renderCollSubChips() {
    const row = $('collSubChips');
    if (!row) return;
    const inColl = storeDirFilter === 'collectibles' || storeDirFilter.startsWith('coll-');
    row.classList.toggle('hidden', !inColl);
    if (!inColl) { row.innerHTML = ''; return; }
    const cols = LAYERS.filter(l => l.collectible);
    const counts = {};
    for (const m of MARKERS) if (m.collectible) counts[m.category] = (counts[m.category] || 0) + 1;
    let html = '';
    if (storeDirFilter === 'collectibles') {
      const total = cols.reduce((a, l) => a + (counts[l.id] || 0), 0);
      html += '<button type="button" class="chip coll-chip' + (collTypeFilter === 'all' ? ' active' : '') + '" data-coll-type="all">All Collectibles (' + total + ')</button>' +
        cols.map(l => '<button type="button" class="chip coll-chip' + (collTypeFilter === l.id ? ' active' : '') + '" data-coll-type="' + l.id + '"><span class="coll-chip-ico layer-dot" style="background:' + l.color + ';--pin-bg:' + l.color + '">' + SVG_ICONS[l.icon] + '</span>' + esc(l.label) + ' (' + (counts[l.id] || 0) + ')</button>').join('');
    }
    const showSets = storeDirFilter === 'coll-card' || (storeDirFilter === 'collectibles' && collTypeFilter === 'coll-card');
    if (showSets) {
      const sets = {};
      for (const m of MARKERS) if (m.cardSet) sets[m.cardSet] = (sets[m.cardSet] || 0) + 1;
      html += '<div class="coll-set-label">🃏 Card sets:</div>' +
        '<button type="button" class="chip coll-chip' + (collSetFilter === 'all' ? ' active' : '') + '" data-coll-set="all">All sets</button>' +
        Object.keys(sets).sort().map(k => '<button type="button" class="chip coll-chip' + (collSetFilter === k ? ' active' : '') + '" data-coll-set="' + esc(k) + '">' + esc(k) + ' (' + sets[k] + ')</button>').join('');
    }
    row.innerHTML = html;
    row.querySelectorAll('[data-coll-type]').forEach(b => { b.onclick = () => { collTypeFilter = b.dataset.collType; if (collTypeFilter !== 'coll-card') collSetFilter = 'all'; storeDirLimit = 150; renderCollSubChips(); renderStoresDirectory(); }; });
    row.querySelectorAll('[data-coll-set]').forEach(b => { b.onclick = () => { collSetFilter = b.dataset.collSet; storeDirLimit = 150; renderCollSubChips(); renderStoresDirectory(); }; });
  }

  function renderStoresDirectory() {
    const favSet = new Set(state.favMarkers);
    const q = ($('storeDirSearch')?.value || '').trim().toLowerCase();
    const list = MARKERS.filter(m => {
      if (m.category === 'style-magazine' || m.category === 'tattoo' || m.category === 'clothing-unlock') return false;
      if (m.collectible) {
        if (!(storeDirFilter === 'collectibles' || storeDirFilter === m.category)) return false;
        if (storeDirFilter === 'collectibles' && collTypeFilter !== 'all' && m.category !== collTypeFilter) return false;
        if (collSetFilter !== 'all' && m.cardSet !== collSetFilter) return false;
      }
      if (activeStoreSub === 'favStores' && !favSet.has(m.id)) return false;
      if (storeDirFilter === 'haircut' && m.category !== 'haircut') return false;
      if (storeDirFilter === 'clothing' && !m.category.startsWith('clothing')) return false;
      if (storeDirFilter === 'footwear' && m.category !== 'footwear') return false;
      if (storeDirFilter === 'gun-store' && m.category !== 'gun-store') return false;
      if (storeDirFilter === 'safehouse' && m.category !== 'safehouse') return false;
      if (storeDirFilter === 'story-location' && m.category !== 'story-location') return false;
      if (storeDirFilter === 'bar-club' && m.category !== 'bar-club') return false;
      if (storeDirFilter === 'gas-station' && m.category !== 'gas-station') return false;
      if (storeDirFilter === 'robbery' && m.category !== 'robbery') return false;
      if (storeDirFilter === 'gang-hideout' && m.category !== 'gang-hideout') return false;
      if (storeDirFilter === 'easter-egg' && m.category !== 'easter-egg') return false;
      if (storeDirFilter === 'strangers-freaks' && m.category !== 'strangers-freaks') return false;
      if (storeDirFilter === 'random-event' && m.category !== 'random-event') return false;
      if ((storeDirFilter === 'collectibles' || storeDirFilter.startsWith('coll-')) && !m.collectible) return false;
      if (q) {
        const hay = (m.name + ' ' + (m.district || '') + ' ' + (m.county || '') + ' ' + (m.robberyType || '') + ' ' + (m.storyType || '') + ' ' + (m.stockTier || '') + ' ' + (m.storyChapter || '') + ' ' + (m.unlockChapter || '') + ' ' + (m.storyNote || '') + ' ' + (m.exclusiveWeapons || []).join(' ') + ' ' + (m.description || '') + ' ' + (m.character || '') + ' ' + (m.timeOfDay || '') + ' ' + (m.trigger || '') + ' ' + (m.reward || '') + ' ' + (m.mission || '') + ' ' + (m.intelType || '') + ' ' + (m.characterNote || '') + ' ' + (m.collectible ? 'collectible ' + (m.collLabel || '') + ' ' + (m.cardSet || '') : '')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const box = $('storesDirectoryList');
    if (!box) return;
    const dirShown = list.slice(0, storeDirLimit);
    box.innerHTML = list.length ? dirShown.map(m => {
      const isFav = favSet.has(m.id);
      const meta = layerMeta(m.category);
      return (
        '<div class="item-card' + (isMarkerTracked(m.id) ? ' is-tracked' : '') + '" style="cursor:pointer" data-open-marker="' + m.id + '">' +
          '<div class="item-card-top">' +
            '<span class="trk-thumb-wrap">' + (m.image ? '<img class="hair-thumb" src="' + esc(m.image) + '" alt="' + esc(m.name) + '" loading="lazy" onerror="this.hidden=true">' : '<div class="layer-dot" style="background:' + meta.color + ';--pin-bg:' + meta.color + '">' + SVG_ICONS[meta.icon] + '</div>') + (isMarkerTracked(m.id) ? TRACKED_BADGE : '') + '</span>' +
            '<div class="item-info">' +
              '<div class="item-title">' + esc(m.name) + '</div>' +
              '<div class="item-sub"><span class="tag" style="background:' + meta.color + '28;color:' + meta.color + '">' + esc(m.salonType || (m.chapter ? m.chapter + ' Safehouse' : '') || (m.gang ? m.gang : '') || m.robberyType || m.storyType || (m.stockTier ? m.stockTier + ' Guns' : '') || m.venueType || meta.label) + '</span><span>' + esc(m.district || 'Leonida') + '</span></div>' +
            '</div>' +
            '<button class="heart-btn ' + (isFav ? 'active' : '') + '" data-fav-store="' + m.id + '" title="Favorite">' + (isFav ? '★' : '☆') + '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('') : '<div class="empty-state">' + (activeStoreSub === 'favStores' ? 'No favorite stores yet — tap ☆ on any salon or store!' : 'No stores match.') + '</div>';

    if (list.length > dirShown.length) box.insertAdjacentHTML('beforeend', '<button type="button" class="btn-secondary full-width" id="storeDirMoreBtn">Show more (' + (list.length - dirShown.length) + ' left)</button>');
    const dirMore = $('storeDirMoreBtn');
    if (dirMore) dirMore.onclick = () => { storeDirLimit += 150; renderStoresDirectory(); };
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
    LOC_CONTEXT = null;
    const q = ($('hairSearch').value || '').trim().toLowerCase();
    const box = $('hairList');
    $('hairCharChips').classList.toggle('hidden', activeHairSub === 'colors' || activeHairSub === 'magazines' || activeHairSub === 'makeup' || activeHairSub === 'nails');
    box.classList.toggle('fit-grid', activeHairSub !== 'magazines');
    box.classList.toggle('card-list', activeHairSub === 'magazines');
    $('hairTypeChips').classList.toggle('hidden', activeHairSub !== 'styles');
    $('makeupChips').classList.toggle('hidden', activeHairSub !== 'makeup');
    $('nailsChips').classList.toggle('hidden', activeHairSub !== 'nails');
    $('hairSearch').placeholder = activeHairSub === 'makeup' ? 'Search makeup looks or salons...' : (activeHairSub === 'nails' ? 'Search nails, manicures or salons...' : 'Search hairstyles or colors...');

    if (activeHairSub === 'nails') {
      const list = NAILS.filter(nl => nailsMatchesFilter(nl, nailsFilter) && nailsMatchesQuery(nl, q));
      const hands = NAILS.filter(nl => nl.imageKind === 'hand close-up').length;
      box.innerHTML = (list.length ? '<div class="makeup-note">💅 ' + list.length + ' of ' + NAILS.length + ' manicures (Lucia). ' + hands + ' show a close-up of Lucia\'s nails on her hands; the rest show the design swatch from gtafits.com because no public hand photo exists for them yet.</div>' : '') +
        (list.map(nl => fitNailCardHtml(nl, { showWhere: true, showMap: true })).join('') || '<div class="empty-state">No manicures match that filter.</div>');
      wireNailCards(box, renderHairPanel);
      return;
    }

    if (activeHairSub === 'makeup') {
      const list = MAKEUP.filter(mk => makeupMatchesFilter(mk, makeupFilter) && makeupMatchesQuery(mk, q));
      box.innerHTML = (list.length ? '<div class="makeup-note">💄 ' + list.length + ' of ' + MAKEUP.length + ' salon makeup looks (Lucia). ' + MAKEUP.filter(m => m.face).length + ' show a close-up of Lucia\'s face with the color palette in the corner; the rest show the palette only because no public face photo exists for them yet.</div>' : '') +
        (list.map(mk => fitMakeupCardHtml(mk, { showWhere: true, showMap: true })).join('') || '<div class="empty-state">No makeup looks match that filter.</div>');
      wireMakeupCards(box, renderHairPanel);
      return;
    }

    if (activeHairSub === 'magazines') {
      box.innerHTML = MAG_INTRO + magFilterChipsHtml('hairMagChips') + renderMagazineListHtml(hairCharFilter, q, false);
      wireMagFilterChips(box, renderHairPanel);
      wireJumpButtons(box);
      wireTrackedButtons(box);
    } else if (activeHairSub === 'styles' || activeHairSub === 'saved') {
      const styles = HAIR_STYLES.filter(s => {
        if (activeHairSub === 'saved' && !state.savedHair.includes(s.id)) return false;
        if (hairCharFilter !== 'all' && s.character !== hairCharFilter) return false;
        if (activeHairSub === 'styles' && hairTypeFilter !== 'all' && s.type !== hairTypeFilter) return false;
        if (q && !(s.name.toLowerCase().includes(q) || s.salons.join(' ').toLowerCase().includes(q))) return false;
        return true;
      });

      let colorHtml = '';
      let savedMakeupHtml = '';
      if (activeHairSub === 'saved') {
        colorHtml = HAIR_COLORS.filter(c => state.savedColors.includes(c.id)).map(renderHairColorCard).join('');
        const savedMk = MAKEUP.filter(mk => (state.savedMakeup || []).includes(mk.id) && makeupMatchesQuery(mk, q) && (hairCharFilter === 'all' || String(mk.character).toLowerCase() === hairCharFilter));
        if (savedMk.length && colorHtml) colorHtml = '<div class="saved-colors-label">Hair Colors</div>' + colorHtml;
        savedMakeupHtml = savedMk.length ? '<div class="saved-colors-label">💄 Saved Makeup (' + savedMk.length + ')</div>' + savedMk.map(mk => fitMakeupCardHtml(mk, { showWhere: true, showMap: true })).join('') : '';
      }

      const styleHtml = styles.map(s => {
        const saved = state.savedHair.includes(s.id);
        const whereText = s.salons.length ? s.salons.join(', ') : 'Every salon (18)';
        return fitStyleCardHtml(s, { showWhere: true, showMap: true });
      }).join('');

      let savedNailsHtml = '';
      if (activeHairSub === 'saved') {
        const savedNl = NAILS.filter(nl => (state.savedNails || []).includes(nl.id) && nailsMatchesQuery(nl, q) && (hairCharFilter === 'all' || String(nl.character).toLowerCase() === hairCharFilter));
        savedNailsHtml = savedNl.length ? '<div class="saved-colors-label">💅 Saved Nails (' + savedNl.length + ')</div>' + savedNl.map(nl => fitNailCardHtml(nl, { showWhere: true, showMap: true })).join('') : '';
      }
      box.innerHTML = (colorHtml + styleHtml + savedMakeupHtml + savedNailsHtml) || '<div class="empty-state">Nothing saved yet. Tap ♡ on any hairstyle, color, makeup look or nails to favorite it.</div>';
      wireNailCards(box, renderHairPanel);
      wireMakeupCards(box, renderHairPanel);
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
    return fitColorCardHtml(c, { showMap: true });
  }


  // ===== MAKEUP (salon makeup looks) =====
  function makeupSalonCountText(mk) {
    if (mk.allMakeupSalons) return 'All 13 salons';
    return mk.salonCount + (mk.salonCount === 1 ? ' salon' : ' salons');
  }
  function fitMakeupCardHtml(mk, opts) {
    opts = opts || {};
    const saved = (state.savedMakeup || []).includes(mk.id);
    return (
      '<div class="fit-card fit-makeup-card" data-makeup-id="' + mk.id + '">' +
        (mk.face
          ? '<div class="fit-preview" data-lightbox="' + esc(mk.face) + '" data-lb-title="' + esc(mk.name) + ' — Lucia wearing it" data-lb-kind="closeup" data-lb-palette="' + esc(mk.thumb) + '" title="Click to zoom in">' +
              '<img class="fit-img fit-face-img" src="' + esc(mk.face) + '" alt="' + esc(mk.name) + ' on Lucia" loading="lazy" decoding="async" onerror="this.hidden=true">' +
              '<span class="palette-badge" title="Color palette"><img src="' + esc(mk.thumb) + '" alt="' + esc(mk.name) + ' makeup palette" loading="lazy" decoding="async"></span>' +
              '<button class="fit-save heart-btn ' + (saved ? 'active' : '') + '" data-save-makeup="' + mk.id + '" title="Save makeup look">' + (saved ? '&#9829;' : '&#9825;') + '</button>' +
            '</div>'
          : '<div class="fit-preview" data-lightbox="' + esc(mk.thumb) + '" data-lb-title="' + esc(mk.name) + ' (makeup palette)" data-lb-kind="closeup" title="Click to zoom in">' +
              '<img class="fit-img fit-swatch-img" src="' + esc(mk.thumb) + '" alt="' + esc(mk.name) + ' makeup palette" loading="lazy" decoding="async" onerror="this.hidden=true">' +
              '<button class="fit-save heart-btn ' + (saved ? 'active' : '') + '" data-save-makeup="' + mk.id + '" title="Save makeup look">' + (saved ? '&#9829;' : '&#9825;') + '</button>' +
            '</div>') +
        '<div class="fit-name">' + esc(mk.name) + '</div>' +
        '<div class="fit-meta">' + locChipHtml('makeup', mk.id, makeupSalonCountText(mk)) + '<span class="price-tag">' + (mk.price == null ? 'Price n/a' : '$' + mk.price) + '</span></div>' +
        '<div class="fit-tags"><span class="tag ' + String(mk.character || '').toLowerCase() + '">' + esc(mk.character) + '</span><span class="tag makeup-tag">Makeup</span>' +
          (mk.unlock ? '<span class="tag gold">📖 Magazine</span>' : '') + (mk.exclusive ? '<span class="tag">Exclusive</span>' : '') + '</div>' +
        alsoAvailableHtml('makeup', mk.id) +
        (opts.showWhere ? '<div class="fit-where loc-where" data-loc-kind="makeup" data-loc-id="' + esc(mk.id) + '" role="button" tabindex="0" title="See salon locations">' + esc(mk.salonNames.join(', ')) + '</div>' : '') +
        (mk.unlock && opts.showWhere ? '<div class="fit-where makeup-unlock">📖 ' + esc(mk.unlock.text) + (mk.unlock.where ? ' Magazine: ' + esc(mk.unlock.where) + '.' : '') + '</div>' : '') +
        (opts.showMap ? '<div class="fit-actions"><button class="sm-btn primary" data-locate-makeup="' + mk.id + '">Show Salons on Map</button></div>' : '') +
      '</div>'
    );
  }
  function makeupMatchesFilter(mk, f) {
    if (f === 'magazine') return !!mk.unlock;
    if (f === 'allsalons') return !!mk.allMakeupSalons;
    if (f === 'exclusive') return !!mk.exclusive;
    return true;
  }
  function makeupMatchesQuery(mk, q) {
    if (!q) return true;
    const hay = (mk.name + ' ' + mk.salonNames.join(' ') + ' makeup' + (mk.unlock ? ' magazine unlock pout' : '')).toLowerCase();
    return q.split(/\s+/).every(t => hay.includes(t));
  }
  function makeupChipsHtml(active, attr) {
    const opts = [['all', 'All'], ['magazine', '📖 Magazine Unlocks'], ['allsalons', 'At All 13 Makeup Salons'], ['exclusive', 'Salon Exclusive']];
    return opts.map(([v, l]) => '<button class="chip ' + (active === v ? 'active' : '') + '" ' + attr + '="' + v + '">' + l + '</button>').join('');
  }
  function toggleSavedMakeup(id) {
    if (!Array.isArray(state.savedMakeup)) state.savedMakeup = [];
    const idx = state.savedMakeup.indexOf(id);
    if (idx === -1) { state.savedMakeup.push(id); showToast('Saved to Makeup Favorites ♥'); }
    else { state.savedMakeup.splice(idx, 1); showToast('Removed from Makeup Favorites'); }
    saveState();
  }
  function locateMakeup(id) {
    const mk = MAKEUP.find(x => x.id === id);
    if (!mk) return;
    if (!activeLayers.has('haircut')) { activeLayers.add('haircut'); renderLayerList(); }
    highlightMarkers(mk.salons.slice(), mk.name + ' makeup');
    if (window.innerWidth <= 820) setSidebarCollapsed(true);
  }
  function wireMakeupCards(box, rerender) {
    box.querySelectorAll('[data-save-makeup]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); toggleSavedMakeup(btn.dataset.saveMakeup); rerender(); if (rerender !== renderHairPanel) renderHairPanel(); };
    });
    box.querySelectorAll('[data-locate-makeup]').forEach(btn => {
      btn.onclick = () => locateMakeup(btn.dataset.locateMakeup);
    });
  }
  function openMakeupFromSearch(id) {
    const mk = MAKEUP.find(x => x.id === id);
    if (!mk) return;
    closeDetailDrawer();
    switchTab('hair');
    $('hairSearch').value = mk.name;
    makeupFilter = 'all';
    $('makeupChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b.dataset.val === 'all'));
    setHairSub('makeup');
    setSidebarCollapsed(false);
    if (!activeLayers.has('haircut')) { activeLayers.add('haircut'); renderLayerList(); }
    highlightMarkers(mk.salons.slice(), mk.name + ' makeup');
    const card = $('hairList').querySelector('[data-makeup-id="' + mk.id + '"]');
    if (card) { card.classList.add('makeup-focus'); card.scrollIntoView({ block: 'center' }); }
  }


  // ===== NAILS (salon manicures) =====
  function nailSalonCountText(nl) {
    if (nl.allNailSalons) return 'All 8 nail salons';
    return nl.salonCount + (nl.salonCount === 1 ? ' salon' : ' salons');
  }
  function fitNailCardHtml(nl, opts) {
    opts = opts || {};
    const saved = (state.savedNails || []).includes(nl.id);
    const hand = nl.imageKind === 'hand close-up';
    const photoNote = hand && nl.photo && !nl.photo.sameLength ? '<span class="tag">Photo: ' + esc(nl.photo.shows.replace(' Nails', '')) + '</span>' : '';
    return (
      '<div class="fit-card fit-nail-card" data-nail-id="' + nl.id + '">' +
        '<div class="fit-preview" data-lightbox="' + esc(nl.thumb) + '" data-lb-title="' + esc(nl.name + ' (' + nl.type + ')') + '" data-lb-kind="closeup" title="Click to zoom in">' +
          '<img class="fit-img' + (hand ? ' fit-nail-hand' : ' fit-swatch-img') + '" src="' + esc(nl.thumb) + '" alt="' + esc(nl.name + ' ' + nl.type) + '" loading="lazy" decoding="async" onerror="this.hidden=true">' +
          '<button class="fit-save heart-btn ' + (saved ? 'active' : '') + '" data-save-nail="' + nl.id + '" title="Save nails">' + (saved ? '&#9829;' : '&#9825;') + '</button>' +
        '</div>' +
        '<div class="fit-name">' + esc(nl.name) + '</div>' +
        '<div class="fit-meta">' + locChipHtml('nails', nl.id, nailSalonCountText(nl)) + '<span class="price-tag">' + (nl.price == null ? 'Price n/a' : '$' + nl.price) + '</span></div>' +
        '<div class="fit-tags"><span class="tag ' + String(nl.character || '').toLowerCase() + '">' + esc(nl.character) + '</span><span class="tag nail-tag">' + esc(nl.type) + '</span>' +
          (nl.exclusive ? '<span class="tag">Exclusive</span>' : '') + photoNote + '</div>' +
        alsoAvailableHtml('nails', nl.id) +
        (opts.showWhere ? '<div class="fit-where loc-where" data-loc-kind="nails" data-loc-id="' + esc(nl.id) + '" role="button" tabindex="0" title="See salon locations">' + esc(nl.salonNames.join(', ')) + '</div>' : '') +
        (opts.showMap ? '<div class="fit-actions"><button class="sm-btn primary" data-locate-nail="' + nl.id + '">Show Salons on Map</button></div>' : '') +
      '</div>'
    );
  }
  function nailsMatchesFilter(nl, f) {
    if (f === 'short') return nl.length === 'Short';
    if (f === 'long') return nl.length === 'Long';
    if (f === 'special') return nl.length === 'Special';
    if (f === 'allsalons') return !!nl.allNailSalons;
    if (f === 'exclusive') return !!nl.exclusive;
    return true;
  }
  function nailsMatchesQuery(nl, q) {
    if (!q) return true;
    const hay = (nl.name + ' ' + nl.type + ' ' + nl.salonNames.join(' ') + ' nails manicure').toLowerCase();
    return q.split(/\s+/).every(t => hay.includes(t));
  }
  function nailsChipsHtml(active, attr) {
    const opts = [['all', 'All'], ['short', 'Short'], ['long', 'Long'], ['special', 'Special'], ['allsalons', 'At All 8 Nail Salons'], ['exclusive', 'Salon Exclusive']];
    return opts.map(([v, l]) => '<button class="chip ' + (active === v ? 'active' : '') + '" ' + attr + '="' + v + '">' + l + '</button>').join('');
  }
  function toggleSavedNail(id) {
    if (!Array.isArray(state.savedNails)) state.savedNails = [];
    const idx = state.savedNails.indexOf(id);
    if (idx === -1) { state.savedNails.push(id); showToast('Saved to Nails Favorites ♥'); }
    else { state.savedNails.splice(idx, 1); showToast('Removed from Nails Favorites'); }
    saveState();
  }
  function locateNail(id) {
    const nl = NAILS.find(x => x.id === id);
    if (!nl) return;
    if (!activeLayers.has('haircut')) { activeLayers.add('haircut'); renderLayerList(); }
    highlightMarkers(nl.salons.slice(), nl.name + ' nails');
    if (window.innerWidth <= 820) setSidebarCollapsed(true);
  }
  function wireNailCards(box, rerender) {
    box.querySelectorAll('[data-save-nail]').forEach(btn => {
      btn.onclick = e => { e.stopPropagation(); toggleSavedNail(btn.dataset.saveNail); rerender(); if (rerender !== renderHairPanel) renderHairPanel(); };
    });
    box.querySelectorAll('[data-locate-nail]').forEach(btn => {
      btn.onclick = () => locateNail(btn.dataset.locateNail);
    });
  }
  function openNailFromSearch(id) {
    const nl = NAILS.find(x => x.id === id);
    if (!nl) return;
    closeDetailDrawer();
    switchTab('hair');
    $('hairSearch').value = nl.name;
    nailsFilter = 'all';
    $('nailsChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b.dataset.val === 'all'));
    setHairSub('nails');
    setSidebarCollapsed(false);
    if (!activeLayers.has('haircut')) { activeLayers.add('haircut'); renderLayerList(); }
    highlightMarkers(nl.salons.slice(), nl.name + ' nails');
    const card = $('hairList').querySelector('[data-nail-id="' + nl.id + '"]');
    if (card) { card.classList.add('nail-focus'); card.scrollIntoView({ block: 'center' }); }
  }

  // ===== CLOTHES CATALOG =====
  function renderClothCardHtml(it, compactStoreMode) {
    const isFav = state.favClothes.includes(it.id);
    const isTrk = isClothTracked(it.id);
    const storeNames = it.stores.map(s => CLOTHING_STORES[s] || s);
    return (
      '<div class="cloth-card' + (isTrk ? ' is-tracked' : '') + '">' +
        '<div class="cloth-img-wrap">' +
          '<img src="' + esc(it.thumb) + '" alt="' + esc(it.name) + '" loading="lazy" data-lightbox="' + esc(it.img || it.thumb) + '" data-lb-title="' + esc(it.name) + '" data-lb-kind="cloth" title="Click to zoom in" />' +
          '<span class="cloth-cat-badge">' + esc(it.category) + '</span>' +
          (isStock305Exclusive(it) ? '<span class="cloth-unlock-badge" title="Only sold at Stock 305 (Ultimate Edition)">🔒 ⭐ Ultimate</span>' : '') +
          '<button class="cloth-fav-corner ' + (isFav ? 'active' : '') + '" data-fav-cloth="' + esc(it.id) + '" title="Favorite item">' + (isFav ? '♥' : '♡') + '</button>' +
          (isTrk ? TRACKED_BADGE : '') +
        '</div>' +
        '<div class="cloth-body">' +
          '<div class="cloth-name">' + esc(it.name) + '</div>' +
          '<div class="cloth-meta"><span class="price-tag">' + fmtPrice(it.minPrice, it.maxPrice) + '</span><span>' + (it.colors > 1 ? it.colors + ' colors' : it.character) + '</span></div>' +
          (!compactStoreMode ? clothLocLineHtml(it, storeNames) : alsoAvailableHtml('cloth', it.id)) +
          (isStock305Exclusive(it) ? '<div class="cloth-unlock-note">🔒 Unlock Required · ⭐ Only at Stock 305 (Ultimate Edition)</div>' : '') +
          '<div class="cloth-actions">' +
            '<button class="sm-btn primary" data-add-fit="' + esc(it.id) + '">+ Outfit</button>' +
            '<button class="sm-btn trk-btn' + (isTrk ? ' done' : '') + '" data-track-cloth="' + esc(it.id) + '" title="Mark as picked up / owned">' + (isTrk ? '✓ Owned' : '✓ Picked Up') + '</button>' +
            (!compactStoreMode ? '<button class="sm-btn' + (isStock305Exclusive(it) ? ' unlock-jump" data-jump-marker="clothing-001' : '" data-find-cloth="' + esc(it.id)) + '">' + (isStock305Exclusive(it) ? '📍 Find on Map' : 'Map') + '</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function wireClothCardButtons(container, onFavChange) {
    container.querySelectorAll('[data-track-cloth]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const on = toggleTracked('trackedClothing', btn.dataset.trackCloth);
        showToast(on ? '✓ Marked as picked up / owned' : 'Unmarked clothing item');
        refreshTrackedViews();
      };
    });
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
    LOC_CONTEXT = null;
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
    wireTrackedButtons(grid);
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
    $('pinNotesInput').value = existingPin ? (existingPin.notes || '') : '';
    selectedPinColor = existingPin ? (existingPin.color || '#ff4f8b') : '#ff4f8b';
    renderPinIconGrid(existingPin ? (existingPin.icon || 'star') : 'star');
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
          '<div class="layer-dot" style="background:' + (p.color || '#ff4f8b') + '">' + customPinIconHtml(p.icon || 'pin') + '</div>' +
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

  // ===== GLOBAL SEARCH (sidebar + on-map search bar) =====
  const SEARCH_PLACE_COLOR = '#f3d9a4';
  function searchCategoryLabel(cat) {
    if (cat === '__place') return 'Town / County';
    if (cat === '__custom') return 'Custom Pin';
    if (cat === '__makeup') return 'Makeup';
    if (cat === '__nails') return 'Nails';
    return layerMeta(cat).label;
  }
  function searchIconHtml(meta) {
    const key = meta && meta.icon;
    const svg = key && SVG_ICONS[key];
    return svg ? svg.replace(/currentColor/g, '#fff') : '📍';
  }
  function buildSearchIndex() {
    const idx = [];
    for (const m of MARKERS) {
      const meta = layerMeta(m.category);
      const name = String(m.name || '');
      const catText = [meta.label, m.intelType, m.mission, m.storyType, m.robberyType, m.venueType, m.salonType, m.collLabel, m.cardSet, m.gang,
        m.category === 'easter-egg' ? 'easter egg easter eggs' : '', m.category === 'collectible' ? 'collectible collectibles' : '', m.category === 'story-location' ? 'story mission' : ''].filter(Boolean).join(' ');
      const region = [m.district, m.county ? m.county + ' County' : ''].filter(Boolean).join(' ');
      const reward = String(m.reward || '');
      const body = [m.description, m.trigger, m.storyNote, m.character, m.timeOfDay, m.brand, m.stockTier, m.chapter, m.storyChapter, m.unlockChapter,
        (m.exclusiveWeapons || []).join(' '), (m.valuables || []).join(' '), (m.safeCodes || []).join(' '), Array.isArray(m.steps) ? m.steps.join(' ') : ''].filter(Boolean).join(' ');
      idx.push({ kind: 'marker', id: m.id, x: m.x, y: m.y, name, n: name.toLowerCase(), cat: m.category, catText: catText.toLowerCase(),
        region, r: region.toLowerCase(), reward, rw: reward.toLowerCase(), b: body.toLowerCase(),
        type: m.salonType || (m.chapter ? m.chapter + ' Safehouse' : '') || m.gang || m.robberyType || m.storyType || (m.stockTier ? m.stockTier + ' Guns' : '') || m.venueType || '' });
    }
    for (const mk of MAKEUP) {
      const region = mk.salonCount + (mk.salonCount === 1 ? ' salon: ' : ' salons: ') + mk.salonNames.join(', ');
      idx.push({ kind: 'makeup', id: mk.id, name: mk.name, n: mk.name.toLowerCase(), cat: '__makeup', catText: 'makeup make-up makeup look salon makeup lucia' + (mk.unlock ? ' magazine unlock' : ''),
        region, r: mk.salonNames.join(' ').toLowerCase(), reward: mk.price == null ? '' : '$' + mk.price, rw: '', b: (mk.unlock ? 'pout no. 93 magazine ' + (mk.unlock.where || '') : '').toLowerCase(), type: 'Makeup' });
    }
    for (const nl of NAILS) {
      const region = nl.salonCount + (nl.salonCount === 1 ? ' salon: ' : ' salons: ') + nl.salonNames.join(', ');
      idx.push({ kind: 'nails', id: nl.id, name: nl.name + ' (' + nl.length + ')', n: (nl.name + ' ' + nl.length).toLowerCase(), cat: '__nails', catText: 'nails nail manicure manicures salon lucia ' + nl.type.toLowerCase(),
        region, r: nl.salonNames.join(' ').toLowerCase(), reward: nl.price == null ? '' : '$' + nl.price, rw: '', b: '', type: nl.type });
    }
    for (const p of PLACES) {
      const name = String(p.name || '');
      const isCounty = p.kind === 'county' || /county/i.test(name);
      const region = isCounty ? 'County' : (p.county ? p.county + ' County' : 'Town');
      idx.push({ kind: 'place', id: 'place:' + name, x: p.x, y: p.y, name, n: name.toLowerCase(), cat: '__place', catText: (isCounty ? 'county ' : 'town ') + 'town county city place area areas district region neighborhood island',
        region, r: region.toLowerCase(), reward: '', rw: '', b: '', type: '' });
    }
    for (const p of (state.customPins || [])) {
      idx.push({ kind: 'custom', id: p.id, x: p.x, y: p.y, name: String(p.name || 'Custom Pin'), n: String(p.name || '').toLowerCase(), cat: '__custom', catText: 'custom pin my pins',
        region: 'X: ' + p.x + ', Y: ' + p.y, r: '', reward: '', rw: '', b: String(p.notes || '').toLowerCase(), type: '' });
    }
    return idx;
  }
  let SEARCH_INDEX = null;
  function normQ(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function runGlobalSearch(query, limit) {
    if (!SEARCH_INDEX) SEARCH_INDEX = buildSearchIndex();
    const q = normQ(query);
    if (!q) return [];
    const tokens = q.split(' ');
    const re = new RegExp('\\b' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const out = [];
    for (const it of SEARCH_INDEX) {
      let score = 0;
      if (it.n === q) score = 1000;
      else if (it.n.startsWith(q)) score = 800;
      else if (re.test(it.n)) score = 700;
      else if (it.n.includes(q)) score = 600;
      else if (it.catText.includes(q)) score = it.cat === 'easter-egg' && /easter/.test(q) ? 520 : 380;
      else if (it.r.includes(q)) score = 300;
      else if (it.rw.includes(q)) score = 260;
      else if (it.b.includes(q)) score = 180;
      else if (tokens.length > 1) {
        const all = it.n + ' ' + it.catText + ' ' + it.r + ' ' + it.rw + ' ' + it.b;
        if (tokens.every(t => all.includes(t))) score = it.n.includes(tokens[0]) ? 420 : 150;
      }
      if (!score) continue;
      // query names a category (e.g. "gun store", "easter eggs"): that category's items come first
      if (q.length >= 3 && it.kind === 'marker') {
        const lbl = layerMeta(it.cat).label.toLowerCase();
        const sing = s => s.replace(/s\b/g, '');
        if (sing(lbl).includes(sing(q))) score = Math.max(score, 760);
      }
      if (it.kind === 'place') score += 40;
      if (it.kind === 'custom') score += 20;
      score -= Math.min(30, it.n.length / 4);
      out.push({ it, score });
    }
    out.sort((a, b) => b.score - a.score || a.it.name.localeCompare(b.it.name));
    return out.slice(0, limit || 20).map(o => o.it);
  }
  function searchHitHtml(it) {
    const isPlace = it.kind === 'place', isCustom = it.kind === 'custom', isMakeup = it.kind === 'makeup', isNails = it.kind === 'nails';
    const meta = isPlace || isCustom || isMakeup || isNails ? null : layerMeta(it.cat);
    const cp = isCustom ? (state.customPins.find(p => p.id === it.id) || {}) : null;
    const color = isPlace ? SEARCH_PLACE_COLOR : (isMakeup ? '#ff5c8a' : (isNails ? '#e07ab5' : (isCustom ? (cp.color || '#ff4f8b') : meta.color)));
    const icon = isPlace ? '<span class="gsearch-emoji">📍</span>' : (isMakeup ? '<span class="gsearch-emoji">💄</span>' : (isNails ? '<span class="gsearch-emoji">💅</span>' : (isCustom ? customPinIconHtml(cp.icon || 'pin') : searchIconHtml(meta))));
    const snippet = [];
    if (it.region) snippet.push(it.region);
    if (it.reward) snippet.push('🎁 ' + it.reward);
    else if (it.type && !snippet.includes(it.type)) snippet.push(it.type);
    return (
      '<div class="search-hit gsearch-hit" role="option" data-skind="' + it.kind + '" data-hit="' + esc(it.id) + '">' +
        '<span class="gsearch-ico" style="background:' + color + '">' + icon + '</span>' +
        '<span class="gsearch-text">' +
          '<span class="search-hit-name">' + esc(it.name) + '</span>' +
          '<span class="search-hit-meta">' + esc(snippet.join(' · ')) + '</span>' +
        '</span>' +
        '<span class="gsearch-badge" style="border-color:' + color + '99;color:' + color + '">' + esc(searchCategoryLabel(it.cat)) + '</span>' +
      '</div>'
    );
  }
  function searchResultsHtml(query, limit) {
    const lim = limit || 25;
    const hits = runGlobalSearch(query, lim);
    if (!hits.length) return '<div class="search-hit gsearch-empty"><span class="search-hit-meta">No results for “' + esc(query.trim()) + '”. Try a name, category (e.g. Easter Egg), reward, town or county.</span></div>';
    return '<div class="gsearch-count">' + hits.length + (hits.length >= lim ? '+' : '') + ' result' + (hits.length === 1 ? '' : 's') + '</div>' + hits.map(searchHitHtml).join('');
  }
  function goToSearchHit(kind, id) {
    if (kind === 'makeup') { openMakeupFromSearch(id); return; }
    if (kind === 'nails') { openNailFromSearch(id); return; }
    if (kind === 'custom') { openCustomPinDetail(id); renderAllMarkers(); return; }
    if (kind === 'place') {
      const p = PLACES.find(x => 'place:' + x.name === id);
      if (!p) return;
      flyToPlace(p);
      showToast('📍 ' + p.name);
      return;
    }
    openMarkerDetail(id); // turns the layer on if hidden, flies to the pin, opens the detail panel
    renderAllMarkers();
  }
  function wireSearchBox(inp, clearBtn, drop, onPick) {
    let t = null;
    const render = () => {
      const q = inp.value;
      if (clearBtn) clearBtn.classList.toggle('hidden', !q.trim());
      if (!q.trim()) { drop.classList.add('hidden'); drop.innerHTML = ''; return; }
      drop.innerHTML = searchResultsHtml(q, 25);
      drop.classList.remove('hidden');
      drop.scrollTop = 0;
    };
    inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(render, 30); });
    inp.addEventListener('focus', () => { if (inp.value.trim()) render(); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const first = drop.querySelector('.gsearch-hit');
        if (first) first.click();
      } else if (e.key === 'Escape') {
        drop.classList.add('hidden');
        if (onPick) onPick(true);
      }
    });
    drop.addEventListener('click', e => {
      const hit = e.target.closest('.gsearch-hit');
      if (!hit) return;
      drop.classList.add('hidden');
      inp.blur();
      goToSearchHit(hit.dataset.skind, hit.dataset.hit);
      if (onPick) onPick(false);
    });
    if (clearBtn) clearBtn.addEventListener('click', () => { inp.value = ''; clearBtn.classList.add('hidden'); drop.classList.add('hidden'); inp.focus(); });
  }
  function wireGlobalSearch() {
    SEARCH_INDEX = null;
    wireSearchBox($('globalSearch'), $('globalSearchClear'), $('globalSearchResults'), null);
    document.addEventListener('click', e => {
      if (!e.target.closest('.global-search-wrap') && !e.target.closest('#globalSearchResults')) $('globalSearchResults').classList.add('hidden');
    });
    const bar = $('mapSearch'), btn = $('mapSearchBtn'), inp = $('mapSearchInput'), drop = $('mapSearchResults'), closeBtn = $('mapSearchClose');
    if (!bar || !btn) return;
    const openMapSearch = () => {
      bar.classList.add('open');
      btn.classList.add('active');
      btn.setAttribute('aria-expanded', 'true');
      setTimeout(() => inp.focus(), 30);
    };
    const closeMapSearch = () => {
      bar.classList.remove('open');
      btn.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
      drop.classList.add('hidden');
      inp.value = '';
    };
    btn.addEventListener('click', e => { e.stopPropagation(); if (bar.classList.contains('open')) closeMapSearch(); else openMapSearch(); });
    closeBtn.addEventListener('click', closeMapSearch);
    wireSearchBox(inp, null, drop, isEsc => {
      if (isEsc) closeMapSearch();
      else { bar.classList.remove('open'); btn.classList.remove('active'); btn.setAttribute('aria-expanded', 'false'); inp.value = ''; }
    });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !/input|textarea|select/i.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); openMapSearch(); }
    });
    [bar, btn].forEach(el => { L.DomEvent.disableClickPropagation(el); L.DomEvent.disableScrollPropagation(el); });
  }

  function updateBadges() {
    $('favCountPill').textContent = state.favMarkers.length;
    $('favStoresCnt').textContent = state.favMarkers.length;
    $('savedHairCount').textContent = state.savedHair.length + state.savedColors.length + (state.savedMakeup || []).length + (state.savedNails || []).length;
    $('favClothesCount').textContent = state.favClothes.length;

    const ob = $('outfitsBadge');
    ob.textContent = state.fits.length;
    ob.classList.toggle('hidden', state.fits.length === 0);

    const pb = $('pinsBadge');
    pb.textContent = state.customPins.length;
    pb.classList.toggle('hidden', state.customPins.length === 0);
  }

  function switchTab(tabName) {
    LOC_CONTEXT = null;
    closeDetailDrawer();
    document.querySelectorAll('.main-tabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tabName));
    if (tabName === 'tracker') renderTrackerPanel();
    if (tabName === 'areas') renderAreasPanel();
  }

  function wireEvents() {
    $('collapseSidebarBtn').onclick = () => setSidebarCollapsed(true);
    $('expandSidebarBtn').onclick = () => setSidebarCollapsed(false);
    $('closeDrawerBtn').onclick = closeDetailDrawer;

    document.querySelectorAll('.main-tabs .tab-btn').forEach(btn => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });
    if ($('areasSearch')) $('areasSearch').addEventListener('input', renderAreasPanel);
    if ($('areasFilter')) $('areasFilter').querySelectorAll('[data-areas]').forEach(btn => {
      btn.onclick = () => {
        areasFilter = btn.dataset.areas;
        $('areasFilter').querySelectorAll('[data-areas]').forEach(b => b.classList.toggle('active', b === btn));
        renderAreasPanel();
      };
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
    $('storeDirSearch').oninput = () => { storeDirLimit = 150; renderStoresDirectory(); };
    $('storeDirChips').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        storeDirFilter = btn.dataset.val;
        storeDirLimit = 150;
        if (storeDirFilter !== 'coll-card') collSetFilter = 'all';
        if (storeDirFilter !== 'collectibles') collTypeFilter = 'all';
        renderCollSubChips();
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
    $('nailsChips').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        nailsFilter = btn.dataset.val;
        $('nailsChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderHairPanel();
      };
    });
    $('makeupChips').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => {
        makeupFilter = btn.dataset.val;
        $('makeupChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
        renderHairPanel();
      };
    });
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
        syncPinIconPreviewColor();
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
          renderStoresDirectory();
          renderTrackerPanel();
          updateTrackerBadge();
          showToast('Imported backup successfully!');
        } catch { showToast('Invalid JSON file'); }
      };
      reader.readAsText(file);
    };

    $('trackerSearch').oninput = () => { trackerLimit = 80; renderTrackerPanel(); };
    $('trackerStatusChips').querySelectorAll('[data-trk-status]').forEach(btn => {
      btn.onclick = () => {
        trackerStatus = btn.dataset.trkStatus;
        $('trackerStatusChips').querySelectorAll('[data-trk-status]').forEach(b => b.classList.toggle('active', b === btn));
        trackerLimit = 80;
        renderTrackerPanel();
      };
    });
    $('trackerGroupSelect').onchange = e => { trackerGroup = e.target.value; trackerLimit = 80; renderTrackerPanel(); };
    $('hideCompletedToggle').onchange = e => { state.hideCompletedPins = e.target.checked; saveState(); renderAllMarkers(); };

    wireGlobalSearch();
    renderTrackerPanel();
    updateTrackerBadge();
  }

  // ===== PHOTO LIGHTBOX =====
  function openLightbox(src, title, kind, palette) {
    let box = $('lightbox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'lightbox';
      box.className = 'lightbox hidden';
      box.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><div class="lightbox-stage"><img alt=""></div><div class="lightbox-palette hidden"><img alt=""><span>Color palette</span></div><div class="lightbox-caption"></div>';
      document.body.appendChild(box);
      box.addEventListener('click', e => { if (e.target === box || e.target.closest('.lightbox-close')) closeLightbox(); });
    }
    const img = box.querySelector('img');
    img.src = src;
    img.alt = title || '';
    box.querySelector('.lightbox-stage').classList.toggle('hair', kind === 'hair');
    box.querySelector('.lightbox-stage').classList.toggle('closeup', kind === 'closeup');
    const pal = box.querySelector('.lightbox-palette');
    if (palette) { pal.querySelector('img').src = palette; pal.querySelector('img').alt = (title || '') + ' color palette'; pal.classList.remove('hidden'); }
    else { pal.classList.add('hidden'); pal.querySelector('img').removeAttribute('src'); }
    box.querySelector('.lightbox-caption').textContent = title || '';
    box.classList.remove('hidden');
  }
  function closeLightbox() { const b = $('lightbox'); if (b) b.classList.add('hidden'); }
  document.addEventListener('click', e => {
    if (e.target.closest('.fit-save')) return; // favorite button sits on top of the sample photo
    const t = e.target.closest('[data-lightbox]');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    openLightbox(t.dataset.lightbox, t.dataset.lbTitle, t.dataset.lbKind, t.dataset.lbPalette);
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
    const isTrk = isTrackedIn('trackedMagStyles', s.id);
    return (
      '<div class="item-card mag-card' + (isTrk ? ' is-tracked' : '') + '" data-mag-style="' + s.id + '">' +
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
          '<span class="trk-thumb-wrap">' + magPhotoHtml(m, m ? m.name : s.name) + (isTrk ? TRACKED_BADGE : '') + '</span>' +
          '<div class="mag-loc-info">' +
            '<div class="mag-loc-title"><span class="pin-ico">📍</span> ' + esc(m ? m.name : 'Style Magazine') + (s.county ? ' · ' + esc(s.county) + ' County' : '') + '</div>' +
            (s.guideWhere ? '<div class="mag-dirs"><b>Where:</b> ' + esc(s.guideWhere.charAt(0).toUpperCase() + s.guideWhere.slice(1)) + '</div>' : '') +
            (desc && !compact ? '<div class="mag-dirs"><b>In game:</b> ' + esc(desc) + '</div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="item-actions wrap">' +
          '<button class="sm-btn map-jump" data-jump-marker="' + esc(s.markerId) + '">📍 Find on Map</button>' +
          '<button class="sm-btn trk-btn' + (isTrk ? ' done' : '') + '" data-track-mag="' + esc(s.id) + '">' + (isTrk ? '✓ Owned' : '✓ Picked Up') + '</button>' +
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
    const isTrk = isTrackedIn('trackedUnlocks', u.id);
    return (
      '<div class="item-card unlock-card' + (isTrk ? ' is-tracked' : '') + '" data-cloth-unlock="' + esc(u.id) + '">' +
        '<div class="item-card-top"><div class="item-info">' +
          '<div class="item-title">' + esc(u.name) + '</div>' +
          '<div class="item-sub">' + unlockBadgesHtml(u) +
            (u.character && u.character !== 'Both' ? '<span class="tag ' + u.character.toLowerCase() + '">' + esc(u.character) + '</span>' : (u.character === 'Both' ? '<span class="tag both">Both</span>' : '')) +
            '<span class="tag">' + esc(u.category) + '</span>' +
          '</div>' +
        '</div></div>' +
        '<div class="unlock-how"><b>How to unlock:</b> ' + esc(u.how) + (u.note ? ' ' + esc(u.note) : '') + '</div>' +
        ((u.locations || []).length ? '<div class="unlock-locs">' + u.locations.map(renderUnlockLocationHtml).join('') + '</div>' : '') +
        '<div class="item-actions wrap"><button class="sm-btn trk-btn' + (isTrk ? ' done' : '') + '" data-track-unlock="' + esc(u.id) + '">' + (isTrk ? '✓ Owned' : '✓ Picked Up / Owned') + '</button></div>' +
        (isTrk ? TRACKED_BADGE : '') +
      '</div>'
    );
  }

  function renderStock305UnlockCard(it, compactStoreMode) {
    const isFav = state.favClothes.includes(it.id);
    const isTrk = isClothTracked(it.id);
    const s305 = MARKER_MAP.get(STOCK305 ? STOCK305.markerId : 'clothing-001');
    return (
      '<div class="cloth-card cloth-unlock-card' + (isTrk ? ' is-tracked' : '') + '">' +
        '<div class="cloth-img-wrap">' +
          '<img src="' + esc(it.thumb) + '" alt="' + esc(it.name) + '" loading="lazy" data-lightbox="' + esc(it.img || it.thumb) + '" data-lb-title="' + esc(it.name) + '" data-lb-kind="cloth" title="Click to zoom in" />' +
          '<span class="cloth-cat-badge">' + esc(it.category) + '</span>' +
          '<span class="cloth-unlock-badge">⭐ Ultimate Edition</span>' +
          '<button class="cloth-fav-corner ' + (isFav ? 'active' : '') + '" data-fav-cloth="' + esc(it.id) + '" title="Favorite item">' + (isFav ? '♥' : '♡') + '</button>' +
          (isTrk ? TRACKED_BADGE : '') +
        '</div>' +
        '<div class="cloth-body">' +
          '<div class="cloth-name">' + esc(it.name) + '</div>' +
          '<div class="cloth-meta"><span class="price-tag">' + fmtPrice(it.minPrice, it.maxPrice) + '</span><span>' + (it.colors > 1 ? it.colors + ' colors' : it.character) + '</span></div>' +
          '<div class="cloth-unlock-note">🔒 Unlock Required · ⭐ Only at Stock 305 (Ultimate Edition store, Stockyard)</div>' +
          (s305 && s305.image && !compactStoreMode ? '<span class="mag-photo" style="width:100%;height:70px;flex-basis:auto;margin-top:4px" data-lightbox="' + esc(s305.imageFull || s305.image) + '" data-lb-title="Stock 305, Stockyard" title="Click to enlarge"><img src="' + esc(s305.image) + '" alt="Stock 305 storefront" loading="lazy" onerror="this.parentNode.hidden=true"></span>' : '') +
          '<div class="cloth-actions">' +
            '<button class="sm-btn primary" data-add-fit="' + esc(it.id) + '">+ Outfit</button>' +
            '<button class="sm-btn trk-btn' + (isTrk ? ' done' : '') + '" data-track-cloth="' + esc(it.id) + '" title="Mark as picked up / owned">' + (isTrk ? '✓ Owned' : '✓ Picked Up') + '</button>' +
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
    wireTrackedButtons(grid);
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

  // ===== PLACE LABELS: 3 tiers with zoom-responsive size, fading and collision avoidance =====
  // Tier 1: counties + big regions. Tier 2: cities, main towns, big areas. Tier 3: districts, small islands/keys, water.
  const placeLabelItems = [];
  function placeLabelTier(p) {
    if (p.kind === 'county' || p.kind === 'region') return 1;
    if (p.tier === 'minor' || p.kind === 'district' || p.kind === 'water') return 3;
    return 2;
  }

  function flyToPlace(p) {
    const tier = placeLabelTier(p);
    const z = tier === 1 ? 2 : tier === 2 ? 3 : 5;
    map.flyTo(L.latLng(p.y, p.x), z, { duration: 0.9 });
    showToast('📍 ' + p.name);
    if (window.innerWidth <= 820) setSidebarCollapsed(true);
  }

  // ===== AREAS PANEL =====
  let areasFilter = 'all';
  function areaTierLabel(t) {
    return t === 1 ? 'County / Big Region' : t === 2 ? 'City / Town / Big Area' : 'District / Neighborhood / Small Area';
  }
  function renderAreasPanel() {
    const list = $('areasList');
    if (!list) return;
    const q = normQ(($('areasSearch') || {}).value || '');
    const groups = [
      [1, 'Counties & Big Regions'],
      [2, 'Major Cities, Towns & Big Areas'],
      [3, 'Smaller Districts, Neighborhoods & Islands'],
    ];
    let html = '';
    let total = 0;
    groups.forEach(([tier, title]) => {
      if (areasFilter !== 'all' && String(tier) !== areasFilter) return;
      const items = PLACES.filter(p => placeLabelTier(p) === tier && (!q || normQ(p.name).includes(q)))
        .sort((a, b) => a.name.localeCompare(b.name));
      if (!items.length) return;
      total += items.length;
      html += '<div class="areas-group"><div class="areas-group-title"><span>' + title + '</span><span class="areas-count">' + items.length + '</span></div>' +
        items.map(p => '<button class="area-row tier' + tier + '" data-area="' + esc(p.name) + '"><span class="area-dot"></span><span class="area-name">' + esc(p.name) + '</span><span class="area-kind">' + esc(p.kind === 'water' ? 'water' : p.kind) + '</span></button>').join('') +
        '</div>';
    });
    list.innerHTML = html || '<p class="hint-text">No areas match “' + esc(q) + '”.</p>';
    list.querySelectorAll('[data-area]').forEach(btn => {
      btn.onclick = () => {
        const p = PLACES.find(x => x.name === btn.dataset.area);
        if (p) flyToPlace(p);
      };
    });
  }

  function renderPlaceLabels(places) {
    if (!places || !places.length) return;
    if (!map.getPane('placeLabelsPane')) {
      const pane = map.createPane('placeLabelsPane');
      pane.style.zIndex = '660'; // above the marker pane (600) so pins never cover County / Town names
      pane.style.pointerEvents = 'none';
    }
    places.forEach(p => {
      const tier = placeLabelTier(p);
      const icon = L.divIcon({
        className: 'place-label-wrap',
        html: '<span class="place-label kind-' + esc(p.kind) + (p.tier ? ' tier-' + esc(p.tier) : '') + ' tier' + tier + '"' + ((p.dx || p.dy) ? ' style="margin-left:' + ((p.dx || 0) / 32) + 'px;top:' + (-(p.dy || 0) / 32) + 'px"' : '') + '>' + esc(p.name) + '</span>',
        iconSize: [0, 0],
        iconAnchor: [0, 0]
      });
      const mk = L.marker([p.y, p.x], { icon, interactive: false, keyboard: false, pane: 'placeLabelsPane' }).addTo(map);
      placeLabelItems.push({ p, tier, mk });
    });
    map.on('zoomend moveend resize', updatePlaceLabels);
    updatePlaceLabels();
  }

  function labelLerp(z, stops) {
    if (z <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      if (z <= stops[i][0]) {
        const [z0, v0] = stops[i - 1], [z1, v1] = stops[i];
        return v0 + (v1 - v0) * (z - z0) / (z1 - z0);
      }
    }
    return stops[stops.length - 1][1];
  }
  // [zoom, value] curves: big when zoomed out, smaller as you zoom in
  const LABEL_CURVES = {
    1: { size: [[0, 1.3], [1, 1.15], [2, 0.95], [3, 0.78], [4, 0.7]], opacity: [[0, 1], [1.5, 1], [2.5, 0.7], [3, 0.35], [3.5, 0]] },
    2: { size: [[1, 1.15], [2, 1.0], [3, 0.88], [4, 0.76], [5, 0.7]], opacity: [[0.4, 0], [1, 1], [3, 1], [4, 0.6], [4.6, 0]] },
    3: { size: [[2.5, 1.0], [4, 0.95], [5, 0.85], [6, 0.76], [7, 0.68]], opacity: [[2.4, 0], [3, 1], [7, 1]] },
  };

  function updatePlaceLabels() {
    if (!map || !placeLabelItems.length) return;
    const z = map.getZoom();
    const phone = window.innerWidth <= 820;
    placeLabelItems.forEach(it => {
      const el = it.mk.getElement();
      const span = el && el.querySelector('.place-label');
      if (!span) return;
      const c = LABEL_CURVES[it.tier];
      const op = labelLerp(z, c.opacity);
      const sc = labelLerp(z, c.size) * (phone && it.tier === 1 ? 0.85 : 1);
      span.style.setProperty('--lbl-scale', sc.toFixed(3));
      span.style.opacity = op.toFixed(3);
      span.style.visibility = op <= 0.02 ? 'hidden' : 'visible';
      it.span = span;
      it.op = op;
      span.classList.remove('lbl-collide');
      span.style.setProperty('--lbl-nudge', '0px');
      // vertical label offsets must use `top` (relative): margin-top collapses through the 0-height marker wrapper and does nothing
      const fz = Math.pow(2, z - 2); // GTABase offsets are screen px tuned for zoom 2
      span.style.marginLeft = it.p.dx ? ((it.p.dx || 0) / 32 * fz).toFixed(1) + 'px' : '';
      span.style.top = it.p.dy ? (-(it.p.dy || 0) / 32 * fz).toFixed(1) + 'px' : '';
    });
    // collision avoidance: higher tier first, then bigger labels; hide a label that overlaps one already kept
    const order = placeLabelItems.filter(it => it.span && it.op > 0.02).sort((a, b) =>
      a.tier - b.tier || (b.span.offsetWidth * b.span.offsetHeight) - (a.span.offsetWidth * a.span.offsetHeight));
    const kept = [];
    const pad = 2;
    const mapRect = $('map').getBoundingClientRect();
    order.forEach(it => {
      const r = it.span.getBoundingClientRect();
      const hit = kept.some(k => !(r.right + pad < k.left || r.left - pad > k.right || r.bottom + pad < k.top || r.top - pad > k.bottom));
      // hide tier 3 labels cut by the edge of the visible map so partial names don't show
      const inView = r.left >= mapRect.left - 1 && r.right <= mapRect.right + 1;
      if (hit && it.tier === 1) {
        // big labels: try sliding up or down just enough to clear the overlap before hiding
        const sc1 = parseFloat(it.span.style.getPropertyValue('--lbl-scale')) || 1;
        let movedOk = null;
        for (const dir of [-1, 1]) {
          let rr = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
          for (let k = 0; k < 6; k++) {
            const blockers = kept.filter(q => !(rr.right + pad < q.left || rr.left - pad > q.right || rr.bottom + pad < q.top || rr.top - pad > q.bottom));
            if (!blockers.length) break;
            let dy = 0;
            blockers.forEach(q => { dy = dir < 0 ? Math.min(dy, q.top - pad - rr.bottom - 1) : Math.max(dy, q.bottom + pad - rr.top + 1); });
            rr = { left: rr.left, right: rr.right, top: rr.top + dy, bottom: rr.bottom + dy };
          }
          const still = kept.some(q => !(rr.right + pad < q.left || rr.left - pad > q.right || rr.bottom + pad < q.top || rr.top - pad > q.bottom));
          if (!still && Math.abs(rr.top - r.top) <= 40) { movedOk = rr; break; }
        }
        if (movedOk) {
          it.span.style.top = ((parseFloat(it.span.style.top) || 0) + (movedOk.top - r.top)).toFixed(1) + 'px';
          kept.push(movedOk);
          return;
        }
      }
      if (hit || (!inView && it.tier === 3)) { it.span.classList.add('lbl-collide'); return; }
      if (!inView && it.tier < 3) {
        // shift big labels inward so the whole name stays on screen (only if it then overlaps nothing)
        let shift = 0;
        if (r.left < mapRect.left + 9) shift = mapRect.left + 9 - r.left;
        else if (r.right > mapRect.right - 9) shift = mapRect.right - 9 - r.right;
        if (shift && r.width <= mapRect.width - 18) {
          const moved = { left: r.left + shift, right: r.right + shift, top: r.top, bottom: r.bottom };
          const clash = kept.some(k => !(moved.right + pad < k.left || moved.left - pad > k.right || moved.bottom + pad < k.top || moved.top - pad > k.bottom));
          if (!clash) {
            const sc = parseFloat(it.span.style.getPropertyValue('--lbl-scale')) || 1;
            it.span.style.setProperty('--lbl-nudge', (shift / sc).toFixed(1) + 'px');
            kept.push(moved);
            return;
          }
        }
      }
      kept.push(r);
    });

  }

  // ===== ?v=15 CLICKABLE STORE / SALON LOCATIONS (Hair, Hair Colors, Makeup, Nails, Clothing) =====
  let LOC_CONTEXT = null; // marker id of the salon / store drawer currently being viewed
  function alsoAvailableHtml(kind, id) {
    if (!LOC_CONTEXT) return '';
    const info = itemLocations(kind, id);
    if (!info) return '';
    const here = info.list.some(m => m.id === LOC_CONTEXT);
    const others = info.list.filter(m => m.id !== LOC_CONTEXT).length;
    if (!others) return '<div class="also-available only-here">Only at this ' + info.word + '</div>';
    const txt = here
      ? 'Also available at ' + others + ' other ' + info.word + (others === 1 ? '' : 's')
      : 'Available at ' + others + ' ' + info.word + (others === 1 ? '' : 's');
    return '<button type="button" class="also-available" data-loc-kind="' + kind + '" data-loc-id="' + esc(id) + '" title="See the other locations"><span>' + txt + '</span><span class="also-arrow">&#8250;</span></button>';
  }
  function locAreaText(m) {
    let district = m.district, county = m.county;
    if (!district) {
      // clothing stores often have no district saved: use the district of the nearest mapped pin that has one
      let best = null, bd = Infinity;
      MARKERS.forEach(k => {
        if (!k.district || k.id === m.id) return;
        const d = (k.x - m.x) * (k.x - m.x) + (k.y - m.y) * (k.y - m.y);
        if (d < bd) { bd = d; best = k; }
      });
      if (best) { district = best.district; if (!county) county = best.county; }
    }
    if (district) district = String(district).replace(/\s+\d+$/, '');
    if (!county && district) {
      const c = MARKERS.find(k => k.county && k.district && String(k.district).replace(/\s+\d+$/, '') === district);
      if (c) county = c.county;
    }
    return [district, county ? county + ' County' : ''].filter(Boolean).join(' · ') || 'Leonida';
  }
  function locChipHtml(kind, id, text) {
    return '<button type="button" class="fit-stores loc-chip" data-loc-kind="' + kind + '" data-loc-id="' + esc(id) + '" title="See where to get it">&#9678; ' + esc(text) + ' <span class="loc-chip-caret">&#9662;</span></button>';
  }
  function clothLocationMarkers(it) {
    const out = [];
    (it.stores || []).forEach(slug => {
      const byId = MARKER_MAP.get(slug);
      if (byId) { if (!out.includes(byId)) out.push(byId); return; }
      MARKERS.forEach(m => { if (m.brandSlug === slug && !out.includes(m)) out.push(m); });
    });
    return out;
  }
  function clothLocLineHtml(it, storeNames) {
    const n = clothLocationMarkers(it).length;
    const label = storeNames.slice(0, 2).join(', ') + (storeNames.length > 2 ? ' +' + (storeNames.length - 2) + ' more' : '');
    return '<button type="button" class="cloth-stores loc-chip" data-loc-kind="cloth" data-loc-id="' + esc(it.id) + '" title="See store locations">&#128205; ' + esc(label) +
      (n > 1 ? ' <span class="cloth-stores-count">' + n + ' locations</span>' : '') + ' <span class="loc-chip-caret">&#9662;</span></button>';
  }
  function salonMarkersByName(names) {
    const all = MARKERS.filter(m => m.category === 'haircut');
    if (!names || !names.length) return all;
    return all.filter(m => names.includes(m.name));
  }
  function itemLocations(kind, id) {
    if (kind === 'hair') {
      const s = HAIR_STYLES.find(x => x.id === id);
      return s ? { name: s.name, word: 'salon', list: salonMarkersByName(s.salons) } : null;
    }
    if (kind === 'color') {
      const c = HAIR_COLORS.find(x => x.id === id);
      return c ? { name: c.name + ' hair color', word: 'salon', list: salonMarkersByName(c.salon === 'Every salon' ? [] : [c.salon]) } : null;
    }
    if (kind === 'makeup') {
      const mk = MAKEUP.find(x => x.id === id);
      return mk ? { name: mk.name, word: 'salon', list: mk.salons.map(i => MARKER_MAP.get(i)).filter(Boolean) } : null;
    }
    if (kind === 'nails') {
      const nl = NAILS.find(x => x.id === id);
      return nl ? { name: nl.name + ' (' + nl.length + ')', word: 'salon', list: nl.salons.map(i => MARKER_MAP.get(i)).filter(Boolean) } : null;
    }
    if (kind === 'cloth') {
      const it = CLOTHING_ITEMS.find(x => x.id === id);
      return it ? { name: it.name, word: 'store', list: clothLocationMarkers(it) } : null;
    }
    return null;
  }
  function goToStoreLocation(markerId) {
    const m = MARKER_MAP.get(markerId);
    if (!m) return;
    closeLocPicker();
    closeLightbox();
    ensureLayerOn(m.category);
    highlightedMarkerIds = new Set([m.id]);
    renderAllMarkers();
    openMarkerDetail(m.id); // opens the store / salon drawer (inside the side panel)
    flyToMarker(m.x, m.y, 5);
    showToast('📍 ' + m.name);
  }
  function closeLocPicker() {
    const p = $('locPicker');
    if (p) p.classList.add('hidden');
  }
  function openLocPicker(kind, id) {
    const info = itemLocations(kind, id);
    if (!info) return;
    const list = info.list.slice().sort((a, b) => a.name.localeCompare(b.name) || String(a.district || '').localeCompare(String(b.district || '')));
    if (list.length <= 1) { if (list.length === 1) goToStoreLocation(list[0].id); return; }
    let p = $('locPicker');
    if (!p) {
      p = document.createElement('div');
      p.id = 'locPicker';
      p.className = 'loc-picker hidden';
      ($('sidebar') || document.body).appendChild(p);
      p.addEventListener('click', e => {
        e.stopPropagation();
        if (e.target === p || e.target.closest('.loc-picker-close')) { closeLocPicker(); return; }
        const row = e.target.closest('[data-loc-go]');
        if (row) goToStoreLocation(row.dataset.locGo);
      });
    }
    const word = info.word;
    p.innerHTML = '<div class="loc-picker-sheet" role="dialog" aria-label="Locations">' +
      '<div class="loc-picker-head"><button type="button" class="loc-picker-back loc-picker-close">&#8592; Back</button>' +
      '<div class="loc-picker-titles"><div class="loc-picker-title">📍 ' + (LOC_CONTEXT ? 'Other locations carrying ' : 'Locations carrying ') + esc(info.name) + '</div>' +
      '<div class="loc-picker-sub">' + list.length + ' ' + word + 's. Tap one to go there on the map.</div></div>' +
      '<button type="button" class="loc-picker-close loc-picker-x" aria-label="Close">&times;</button></div>' +
      '<div class="loc-picker-list">' + list.map(m =>
        '<button type="button" class="loc-row" data-loc-go="' + esc(m.id) + '"><span class="loc-row-pin">📍</span>' +
        '<span class="loc-row-text"><span class="loc-row-name">' + esc(m.name) + (m.id === LOC_CONTEXT ? ' <span class="loc-here">You are here</span>' : '') + '</span>' +
        '<span class="loc-row-area">' + esc(locAreaText(m)) + '</span></span>' +
        '<span class="loc-row-go">›</span></button>').join('') + '</div>' +
      '</div>';
    p.classList.remove('hidden');
  }
  document.addEventListener('click', e => {
    const chip = e.target.closest('[data-loc-kind]');
    if (!chip) return;
    e.preventDefault();
    e.stopPropagation();
    openLocPicker(chip.dataset.locKind, chip.dataset.locId);
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLocPicker();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('loc-where')) {
      e.preventDefault(); openLocPicker(e.target.dataset.locKind, e.target.dataset.locId);
    }
  });

  async function boot() {
    initMap();
    wireEvents();

    if (window.innerWidth <= 820) setSidebarCollapsed(true);

    const [markers, hair, clothing, unlocks, places, makeup, nails] = await Promise.all([
      fetch('data/markers.json').then(r => r.json()),
      fetch('data/hair.json').then(r => r.json()),
      fetch('data/clothing.json').then(r => r.json()),
      fetch('data/unlocks.json').then(r => r.json()).catch(() => null),
      fetch('data/places.json').then(r => r.json()).catch(() => []),
      fetch('data/makeup.json').then(r => r.json()).catch(() => null),
      fetch('data/nails.json').then(r => r.json()).catch(() => null),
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
    if (makeup) {
      MAKEUP = makeup.items || [];
      MAKEUP_SALONS = makeup.salons || [];
      MAKEUP_SALONS.forEach(s => MAKEUP_SALON_MAP.set(s.id, s));
      if ($('makeupSubCount')) $('makeupSubCount').textContent = MAKEUP.length;
    }
    if (nails) {
      NAILS = nails.items || [];
      NAIL_SALONS = nails.salons || [];
      if ($('nailsSubCount')) $('nailsSubCount').textContent = NAILS.length;
    }
    if (!Array.isArray(state.savedNails)) state.savedNails = [];
    if (!Array.isArray(state.savedMakeup)) state.savedMakeup = [];
    SEARCH_INDEX = null;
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
    PLACES = places || [];
    renderPlaceLabels(places);
    renderHairPanel();
    renderClothingCatalog();
    renderFitsList();
    renderCustomPinsList();
    renderTrackerPanel();
    updateTrackerBadge();
    updateBadges();
  }

  boot().catch(err => console.error('Boot error:', err));
})();
