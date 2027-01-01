/* The Legend of Zelda: Ocarina of Time (Nintendo Switch 2) — Exact Switch 2 Areas, Dungeons, Polygons & Pins
   All 21 area maps, Deku Tree 1F minimap, item icons, and screenshots are official Nintendo Switch 2 imagery via Zelda Wiki. */
(function () {
  const D = window.OOT_DATA;
  if (!D) return;

  // ===== 1. OVERWORLD + 21 EXACT SWITCH 2 AREA MAPS + 12 DUNGEONS & MINI-DUNGEONS =====
  // Polygon coordinates on Hyrule Overworld (1980x1440) traced directly from hyrule-oot-switch2.webp.
  D.zones = [
    { id: 'hyrule', group: 'overworld', name: 'Hyrule Overworld', short: 'Hyrule', pill: 'Hyrule',
      url: D.map.url, width: D.map.width, height: D.map.height },

    // --- 21 EXACT SWITCH 2 AREA MAPS ---
    { id: 'hyrule-field', group: 'area', name: 'Hyrule Field', short: 'Hyrule Field', pill: 'Hyrule Field',
      url: 'images/oot/areas/hyrule-field.webp', width: 1600, height: 1022, back: [920, 880],
      poly: [[625,650],[780,625],[955,610],[1095,655],[1110,795],[1050,945],[955,1035],[795,1035],[625,990],[540,865],[570,745]] },

    { id: 'kokiri', group: 'area', name: 'Kokiri Forest', short: 'Kokiri Forest', pill: 'Kokiri Forest',
      url: 'images/oot/areas/kokiri.webp', width: 1600, height: 790, back: [1300, 1020],
      poly: [[1090,930],[1245,925],[1395,945],[1465,1020],[1435,1120],[1270,1150],[1120,1120],[1060,1015]] },

    { id: 'lost-woods', group: 'area', name: 'Lost Woods', short: 'Lost Woods', pill: 'Lost Woods',
      url: 'images/oot/areas/lost-woods.webp', width: 1600, height: 703, back: [1365, 875],
      poly: [[1135,815],[1345,795],[1520,805],[1510,935],[1375,940],[1145,920]] },

    { id: 'sacred-grove', group: 'area', name: 'Sacred Grove', short: 'Sacred Grove', pill: 'Sacred Grove',
      url: 'images/oot/areas/sacred-grove.webp', width: 1600, height: 1142, back: [1615, 895],
      poly: [[1515,805],[1755,810],[1780,975],[1615,1005],[1500,955]] },

    { id: 'market', group: 'area', name: 'Hyrule Castle Town Market', short: 'Castle Town', pill: 'Castle Town',
      url: 'images/oot/areas/market.webp', width: 1600, height: 1028, back: [865, 545],
      poly: [[755,485],[960,475],[980,605],[745,610]] },

    { id: 'hyrule-castle', group: 'area', name: 'Hyrule Castle (Child)', short: 'Hyrule Castle', pill: 'Hyrule Castle',
      url: 'images/oot/areas/hyrule-castle.webp', width: 1600, height: 1114, back: [810, 385],
      poly: [[695,305],[920,305],[940,468],[690,472]] },

    { id: 'ganon-exterior', group: 'area', name: "Ganondorf's Castle Exterior (Adult)", short: "Ganondorf's Castle", pill: "Ganondorf's Ext.",
      url: 'images/oot/areas/ganon-exterior.webp', width: 1600, height: 950, back: [810, 345],
      poly: [[745,275],[885,275],[895,355],[740,355]] },

    { id: 'lonlon', group: 'area', name: 'Lon Lon Ranch', short: 'Lon Lon Ranch', pill: 'Lon Lon Ranch',
      url: 'images/oot/areas/lonlon.webp', width: 1600, height: 863, back: [745, 765],
      poly: [[670,705],[830,705],[845,820],[665,825]] },

    { id: 'kakariko', group: 'area', name: 'Kakariko Village', short: 'Kakariko Village', pill: 'Kakariko',
      url: 'images/oot/areas/kakariko.webp', width: 1600, height: 1085, back: [1220, 600],
      poly: [[1105,535],[1365,525],[1385,665],[1115,675]] },

    { id: 'graveyard', group: 'area', name: 'Kakariko Graveyard', short: 'Graveyard', pill: 'Graveyard',
      url: 'images/oot/areas/graveyard.webp', width: 1600, height: 612, back: [1485, 515],
      poly: [[1375,455],[1615,445],[1630,575],[1385,585]] },

    { id: 'deathmountain', group: 'area', name: 'Death Mountain Trail', short: 'Death Mtn Trail', pill: 'Death Mtn Trail',
      url: 'images/oot/areas/deathmountain.webp', width: 1600, height: 1060, back: [1135, 425],
      poly: [[1030,355],[1215,340],[1215,520],[1035,515]] },

    { id: 'goron-city', group: 'area', name: 'Goron City', short: 'Goron City', pill: 'Goron City',
      url: 'images/oot/areas/goron-city.webp', width: 1600, height: 1004, back: [1295, 395],
      poly: [[1215,320],[1415,325],[1425,455],[1215,455]] },

    { id: 'dm-crater', group: 'area', name: 'Death Mountain Crater', short: 'DM Crater', pill: 'DM Crater',
      url: 'images/oot/areas/dm-crater.webp', width: 1600, height: 1082, back: [1235, 225],
      poly: [[1110,145],[1345,145],[1370,315],[1100,315]] },

    { id: 'zora-river', group: 'area', name: "Zora's River", short: "Zora's River", pill: "Zora's River",
      url: 'images/oot/areas/zora-river.webp', width: 1600, height: 750, back: [1265, 735],
      poly: [[1112,688],[1126,688],[1142,688],[1175,688],[1208,700],[1235,685],[1265,678],[1300,680],[1328,673],[1358,672],[1388,670],[1412,668],[1435,680],[1448,704],[1448,733],[1436,755],[1412,771],[1370,777],[1330,783],[1295,793],[1250,793],[1208,788],[1170,779],[1135,768],[1113,754]] },

    { id: 'zora', group: 'area', name: "Zora's Domain", short: "Zora's Domain", pill: "Zora's Domain",
      url: 'images/oot/areas/zora.webp', width: 1600, height: 903, back: [1538, 707],
      poly: [[1534,668],[1562,671],[1588,677],[1606,684],[1609,700],[1604,720],[1593,736],[1575,743],[1548,746],[1518,745],[1498,735],[1485,720],[1474,704],[1468,691],[1473,679],[1492,671],[1512,671]] },

    { id: 'zora-fountain', group: 'area', name: "Zora's Fountain", short: "Zora's Fountain", pill: "Zora's Fountain",
      url: 'images/oot/areas/zora-fountain.webp', width: 1600, height: 1015, back: [1705, 690],
      poly: [[1694,556],[1704,570],[1713,568],[1728,563],[1738,582],[1740,604],[1755,612],[1766,634],[1782,646],[1794,667],[1788,686],[1794,715],[1802,748],[1796,778],[1776,784],[1748,786],[1718,774],[1685,766],[1650,758],[1630,746],[1622,723],[1618,697],[1620,670],[1626,645],[1624,620],[1632,598],[1645,584],[1664,580],[1674,575],[1676,563]] },

    { id: 'lakehylia', group: 'area', name: 'Lake Hylia', short: 'Lake Hylia', pill: 'Lake Hylia',
      url: 'images/oot/areas/lakehylia.webp', width: 1600, height: 940, back: [770, 1195],
      poly: [[570,1045],[985,1045],[1025,1315],[575,1315]] },

    { id: 'gerudo', group: 'area', name: 'Gerudo Valley', short: 'Gerudo Valley', pill: 'Gerudo Valley',
      url: 'images/oot/areas/gerudo.webp', width: 1600, height: 1144, back: [475, 775],
      poly: [[340,680],[575,675],[585,865],[355,865]] },

    { id: 'gerudo-fortress', group: 'area', name: "Gerudo's Fortress", short: "Gerudo's Fortress", pill: "Gerudo Fortress",
      url: 'images/oot/areas/gerudo-fortress.webp', width: 1600, height: 1092, back: [445, 580],
      poly: [[335,495],[575,495],[585,670],[340,670]] },

    { id: 'mirage-desert', group: 'area', name: 'Mirage Desert', short: 'Mirage Desert', pill: 'Mirage Desert',
      url: 'images/oot/areas/mirage-desert.webp', width: 1600, height: 774, back: [365, 425],
      poly: [[225,365],[510,365],[505,495],[225,495]] },

    { id: 'desert-colossus', group: 'area', name: 'Evil Desert Colossus', short: 'Desert Colossus', pill: 'Desert Colossus',
      url: 'images/oot/areas/desert-colossus.webp', width: 1600, height: 969, back: [345, 305],
      poly: [[225,240],[475,240],[485,365],[225,365]] },

    // --- 12 DUNGEONS & MINI-DUNGEONS (with floor selectors!) ---
    { id: 'd-deku', group: 'dungeon', name: 'Inside the Deku Tree', short: 'Deku Tree', pill: 'Deku Tree',
      parentZone: 'kokiri', back: [1348, 1020], parentBack: [1300, 395], era: 'Child',
      boss: 'Queen Gohma', item: 'Fairy Slingshot', itemImg: 'slingshot',
      remakeNote: 'Switch 2: The cracked wall on B1 was replaced by a spider web you burn with a Deku Stick, and Gohma shields its eye with its mandibles between stun windows.',
      floors: [
        { id: '3F', label: '3F', mapUrl: null, photo: 'deku-3f', desc: 'Upper canopy ledge with the drop-down jump to break the 1F spider web.' },
        { id: '2F', label: '2F', mapUrl: null, photo: 'deku-2f', desc: 'Fairy Slingshot room, Compass room, and vines climbing to 3F.' },
        { id: '1F', label: '1F', mapUrl: 'images/oot/dungeons/deku-1f.webp', width: 558, height: 557, photo: 'deku-1f', desc: 'Main entrance chamber with the central spider web and climbing vines. Exact Switch 2 1F minimap.' },
        { id: 'B1', label: 'B1', mapUrl: null, photo: 'deku-b1', desc: 'Water pool, diving switch, spike-log corridor, and the Switch 2 webbed wall leading to B2.' },
        { id: 'B2', label: 'B2', mapUrl: null, photo: 'deku-b2', desc: '2-3-1 Deku Scrub puzzle corridor and Queen Gohma’s Boss Chamber.' }
      ], defaultFloor: '1F' },

    { id: 'd-dodongo', group: 'dungeon', name: "Dodongo's Cavern", short: "Dodongo's Cavern", pill: "Dodongo's Cav.",
      parentZone: 'deathmountain', back: [1135, 435], parentBack: [835, 760], era: 'Child',
      boss: 'King Dodongo', item: 'Bomb Bag', itemImg: 'bomb-bag',
      remakeNote: 'Switch 2: King Dodongo summons Baby Dodongos after the first hit, and ducking with the Hylian Shield no longer blocks his rolling attack.',
      floors: [
        { id: '2F', label: '2F', mapUrl: null, photo: 'dodongo', desc: 'Upper bridge above the giant skull, Lizalfos arenas, Bomb Bag chest, and eye-switch balcony.' },
        { id: '1F', label: '1F', mapUrl: null, photo: 'dodongo-boss', desc: 'Main lava hub, Baby Dodongo halls, giant Dodongo skull mouth, and King Dodongo’s lava arena.' }
      ], defaultFloor: '1F' },

    { id: 'd-jabu', group: 'dungeon', name: "Inside Jabu-Jabu's Belly", short: "Jabu-Jabu", pill: "Jabu-Jabu",
      parentZone: 'zora-fountain', back: [1685, 675], parentBack: [1010, 465], era: 'Child',
      boss: 'Barinade', item: 'Boomerang', itemImg: 'boomerang',
      remakeNote: 'Switch 2: Rear 1F rooms now connect directly to the central corridor, Big Octo’s arena spikes are removed, and Barinade sinks before spinning its Bari.',
      floors: [
        { id: '1F', label: '1F', mapUrl: null, photo: 'jabu-1f', desc: 'Entrance hall, streamlined rear tentacle rooms, Boomerang chest, Big Octo, and Barinade’s chamber.' },
        { id: 'B1', label: 'B1', mapUrl: null, photo: 'jabu-b1', desc: 'Lower stomach pool where Princess Ruto falls, rising water platform, and Gold Skulltulas.' }
      ], defaultFloor: '1F' },

    { id: 'd-forest', group: 'dungeon', name: 'Forest Temple', short: 'Forest Temple', pill: 'Forest Temple',
      parentZone: 'sacred-grove', back: [1645, 895], parentBack: [855, 165], era: 'Adult',
      boss: 'Phantom Ganon', item: 'Fairy Bow', itemImg: 'bow',
      remakeNote: 'Switch 2: The very first door is locked so you can’t miss the courtyard Small Key, twisted-hallway switches show their state on frames and the map, an elevator connects the Stone Tower, and you can Hookshot Phantom Ganon when stunned.',
      floors: [
        { id: '2F', label: '2F', mapUrl: null, photo: 'forest-temple', desc: 'Twisted corridors, block-push puzzle, Fairy Bow Stalfos room, and Joelle & Beth Poe Sister galleries.' },
        { id: '1F', label: '1F', mapUrl: null, photo: 'forest-temple', desc: 'Entrance courtyard, central 4-Poe elevator hall, east/west courtyards, and Amy/Meg Poe fights.' },
        { id: 'B1', label: 'B1', mapUrl: null, photo: 'forest-boss', desc: 'Drained well tunnel (Small Key & Gold Skulltula) and rotating wall maze below the main hall.' },
        { id: 'B2', label: 'B2', mapUrl: null, photo: 'forest-boss', desc: 'Phantom Ganon’s portrait gallery boss arena.' }
      ], defaultFloor: '1F' },

    { id: 'd-fire', group: 'dungeon', name: 'Fire Temple', short: 'Fire Temple', pill: 'Fire Temple',
      parentZone: 'dm-crater', back: [1252, 230], parentBack: [835, 315], era: 'Adult',
      boss: 'Volvagia', item: 'Megaton Hammer', itemImg: 'hammer',
      remakeNote: 'Switch 2: A 3F drop now has a lava pit instead of dropping you all the way to 1F, the Flame Wall maze switch turns off all walls, and Ice Arrows can freeze Volvagia’s head!',
      floors: [
        { id: '5F', label: '5F', mapUrl: null, photo: 'fire-temple', desc: 'Timed pillar dash to the Megaton Hammer chest and the stone block drop down to 4F.' },
        { id: '4F', label: '4F', mapUrl: null, photo: 'fire-temple', desc: 'Flare Dancer arena, upper Goron cells, and Scarecrow Song tower for Gold Skulltulas.' },
        { id: '3F', label: '3F', mapUrl: null, photo: 'fire-temple', desc: 'Boulder maze, Flame Wall labyrinth (Switch 2 single-switch disable), and Song of Time Skulltula.' },
        { id: '2F', label: '2F', mapUrl: null, photo: 'fire-temple', desc: 'Rolling boulder room and climbing grates.' },
        { id: '1F', label: '1F', mapUrl: null, photo: 'fire-temple', desc: 'Entrance hub, Darunia’s chamber, lava bridge, Boss Key cell, and Volvagia’s Boss Room.' }
      ], defaultFloor: '1F' },

    { id: 'd-water', group: 'dungeon', name: 'Water Temple', short: 'Water Temple', pill: 'Water Temple',
      parentZone: 'lakehylia', back: [790, 1235], parentBack: [740, 610], era: 'Adult',
      boss: 'Morpha', item: 'Longshot', itemImg: 'longshot',
      remakeNote: 'Switch 2: The notorious hidden key under the central pillar and its locked door were removed (4 required keys total), lattice walls improve sightlines, the map displays current water level, and Morpha has expanded tentacle attacks.',
      floors: [
        { id: '3F', label: '3F', mapUrl: null, photo: 'water-temple', desc: 'High water-level emblem, Dark Link’s illusion room, Longshot chest, and Boss Door corridor.' },
        { id: '2F', label: '2F', mapUrl: null, photo: 'water-temple', desc: 'Mid water-level emblem inside the central tower, Ruto’s tunnel, and cracked-wall Small Key.' },
        { id: '1F', label: '1F', mapUrl: null, photo: 'water-temple', desc: 'Entrance chamber, Princess Ruto meeting room, low water-level emblem, and whirlpool room.' },
        { id: 'B1', label: 'B1', mapUrl: null, photo: 'water-temple', desc: 'Submerged lower passages, vortex river, Boss Key room, and Gold Skulltula gates.' }
      ], defaultFloor: '1F' },

    { id: 'd-shadow', group: 'dungeon', name: 'Shadow Temple', short: 'Shadow Temple', pill: 'Shadow Temple',
      parentZone: 'graveyard', back: [1550, 500], parentBack: [1375, 310], era: 'Adult',
      boss: 'Bongo Bongo', item: 'Hover Boots', itemImg: 'hover-boots',
      remakeNote: 'Switch 2: The bird statue by the ferry is on the near side and broken with a Bomb or Megaton Hammer; the Boss Key compactor has webs hinting fire/explosives and locks you in until destroyed.',
      floors: [
        { id: 'B1', label: 'B1', mapUrl: null, photo: 'shadow-temple', desc: 'Truth-spinner statue entrance and first illusion wall.' },
        { id: 'B2', label: 'B2', mapUrl: null, photo: 'shadow-temple', desc: 'Dead Hand rematch and Hover Boots chest.' },
        { id: 'B3', label: 'B3', mapUrl: null, photo: 'shadow-temple', desc: 'Beamos pit, guillotine gauntlet, Silver Crystal rooms, and invisible scythe chamber.' },
        { id: 'B4', label: 'B4', mapUrl: null, photo: 'shadow-ship', desc: 'Ghost Ship ferry, bird statue bridge, Boss Key spike-compactor room, and Bongo Bongo’s drum arena.' }
      ], defaultFloor: 'B4' },

    { id: 'd-spirit', group: 'dungeon', name: 'Spirit Temple', short: 'Spirit Temple', pill: 'Spirit Temple',
      parentZone: 'desert-colossus', back: [345, 290], parentBack: [425, 485], era: 'Child & Adult',
      boss: 'Twinrova', item: 'Silver Gauntlets & Mirror Shield', itemImg: 'mirror-shield',
      remakeNote: 'Switch 2: Split twin staircases in the entrance, indented Armos floor switch, mechanical split climbable walls, and Twinrova requires 3 deflections in phase 1 with fake-out attacks.',
      floors: [
        { id: '4F', label: '4F', mapUrl: null, photo: 'spirit-temple', desc: 'Mirror-light puzzle above the giant statue and Twinrova’s boss arena.' },
        { id: '3F', label: '3F', mapUrl: null, photo: 'spirit-temple', desc: 'Adult Iron Knuckle & Mirror Shield balcony, plus Boss Key room.' },
        { id: '2F', label: '2F', mapUrl: null, photo: 'spirit-temple', desc: 'Child Iron Knuckle & Silver Gauntlets balcony, plus Adult shifting-mirror halls.' },
        { id: '1F', label: '1F', mapUrl: null, photo: 'spirit-temple', desc: 'Entrance hall (Child crawlspace left, Adult silver block right), Armos room, and central goddess statue.' }
      ], defaultFloor: '1F' },

    { id: 'd-ganon', group: 'dungeon', name: "Inside Ganondorf's Castle", short: "Ganondorf's Castle", pill: "Ganondorf's Cst.",
      parentZone: 'ganon-exterior', back: [810, 345], parentBack: [740, 295], era: 'Adult',
      boss: 'Ganondorf & Ganon', item: 'Golden Gauntlets', itemImg: 'golden-gauntlets',
      remakeNote: 'Switch 2: Castle and Tower are seamlessly merged with a base elevator, the Boss Key opens Ganondorf’s Chamber directly, you can Longshot Ganondorf when stunned, and the escape with Zelda is expanded.',
      floors: [
        { id: 'Tower', label: 'Tower', mapUrl: null, photo: 'ganon-tower', desc: 'Seamless upper stairwell, Dinolfos/Stalfos/Iron Knuckle arenas, Boss Key chest, and Ganondorf’s Chamber.' },
        { id: '1F', label: '1F', mapUrl: null, photo: 'ganon-castle', desc: 'Grand stained-glass hall and all Six Barrier Trials (Forest, Fire, Water, Shadow, Spirit, Light) + Golden Gauntlets.' }
      ], defaultFloor: '1F' },

    { id: 'd-well', group: 'dungeon', name: 'Bottom of the Well', short: 'Bottom of Well', pill: 'Bottom of Well',
      parentZone: 'kakariko', back: [1235, 635], parentBack: [925, 575], era: 'Child',
      boss: 'Dead Hand', item: 'Lenses of Truth', itemImg: 'lens',
      remakeNote: 'Switch 2: The crawlspace to Dead Hand moved behind the Zelda’s Lullaby fountain, and you drop into the Dead Hand room through an illusionary floor.',
      floors: [
        { id: 'B1', label: 'B1', mapUrl: null, photo: 'well-b1', desc: 'Main ring corridor, central Triforce fountain, locked inner rooms, and Dead Hand / Lenses of Truth.' },
        { id: 'B2', label: 'B2', mapUrl: null, photo: 'well-b2', desc: 'Submerged crystal room (5 Crystals to unseal the door) and lower passages.' },
        { id: 'B3', label: 'B3', mapUrl: null, photo: 'well', desc: 'Pitfall cellar with Skulltulas, ReDeads, and climbing vines back to B1.' }
      ], defaultFloor: 'B1' },

    { id: 'd-ice', group: 'dungeon', name: 'Ice Cavern', short: 'Ice Cavern', pill: 'Ice Cavern',
      parentZone: 'zora-fountain', back: [1705, 625], parentBack: [740, 210], era: 'Adult',
      boss: 'White Wolfos', item: 'Iron Boots & Serenade of Water', itemImg: 'iron-boots',
      remakeNote: 'Switch 2: The N64 Piece of Heart in the Compass room was relocated to a Business Scrub inside Death Mountain Crater (Child Link)!',
      floors: [
        { id: '1F', label: '1F', mapUrl: null, photo: 'ice-cavern', desc: 'Spinning blade hall, 5-Crystal chamber, Blue Fire fountain, ice-block puzzle, and Iron Boots arena.' }
      ], defaultFloor: '1F' },

    { id: 'd-gtg', group: 'dungeon', name: 'Gerudo Training Ground', short: 'Training Ground', pill: 'Training Ground',
      parentZone: 'gerudo-fortress', back: [425, 550], parentBack: [735, 360], era: 'Adult',
      boss: 'Combat Gauntlet', item: 'Ice Arrows', itemImg: 'ice-arrow',
      remakeNote: 'Switch 2: Ice Arrows are now much more valuable — they can freeze Volvagia’s head during the Fire Temple fight!',
      floors: [
        { id: '1F', label: '1F', mapUrl: null, photo: 'gtg', desc: 'West combat wing, East puzzle & lava/underwater Crystal wing, and the central locked-door maze to the Ice Arrows.' }
      ], defaultFloor: '1F' }
  ];

  // Area-level dungeon entrance hotspots (so zooming into an entrance inside an Area Map opens the Dungeon!)
  D.areaEntrances = {
    'kokiri':          [{ target: 'd-deku', name: 'Inside the Deku Tree', x: 1300, y: 395, r: 165 }],
    'deathmountain':   [{ target: 'd-dodongo', name: "Dodongo's Cavern", x: 835, y: 760, r: 120 }],
    'zora-fountain':   [
      { target: 'd-jabu', name: "Inside Jabu-Jabu's Belly", x: 1010, y: 465, r: 140 },
      { target: 'd-ice', name: 'Ice Cavern', x: 740, y: 210, r: 120 }
    ],
    'sacred-grove':    [{ target: 'd-forest', name: 'Forest Temple', x: 855, y: 165, r: 140 }],
    'dm-crater':       [{ target: 'd-fire', name: 'Fire Temple', x: 835, y: 315, r: 130 }],
    'lakehylia':       [{ target: 'd-water', name: 'Water Temple', x: 740, y: 610, r: 130 }],
    'graveyard':       [{ target: 'd-shadow', name: 'Shadow Temple', x: 1375, y: 310, r: 125 }],
    'kakariko':        [{ target: 'd-well', name: 'Bottom of the Well', x: 925, y: 575, r: 110 }],
    'desert-colossus': [{ target: 'd-spirit', name: 'Spirit Temple', x: 425, y: 485, r: 145 }],
    'gerudo-fortress': [{ target: 'd-gtg', name: 'Gerudo Training Ground', x: 735, y: 360, r: 120 }],
    'ganon-exterior':  [{ target: 'd-ganon', name: "Inside Ganondorf's Castle", x: 740, y: 295, r: 150 }]
  };

  // ===== 2. PRECISELY PLACED PINS ACROSS ALL 21 SWITCH 2 AREAS & 12 DUNGEONS =====
  // Coordinates match the exact cropped official Switch 2 WebP maps (1600 x H).
  const Z = [];
  function add(zone, id, cat, name, area, x, y, opts) {
    Z.push(Object.assign({ id, zone, cat, name, area, x, y }, opts));
  }

  // --- KOKIRI FOREST (1600x790) ---
  add('kokiri', 'zk-deku', 'dungeon', 'Great Deku Tree Entrance', 'Kokiri Forest', 1300, 395, {
    era: 'Child', req: 'Kokiri Sword & Deku Shield', openZone: 'd-deku', itemImg: 'kokiri-emerald', photo: 'deku-tree',
    desc: 'Eastern clearing holding the Great Deku Tree. Zoom in or tap Open Map to view all 5 floors.',
    steps: ['Grab the Kokiri Sword in the southwest training hole and buy the Deku Shield (40 Rupees) at the shop.', 'Equip both and walk past Mido into the eastern tunnel.'] });
  add('kokiri', 'zk-sword', 'item', 'Kokiri Sword', 'Kokiri Forest', 385, 585, {
    era: 'Child', req: 'None', itemImg: 'kokiri-sword', photo: 'kokiri-forest',
    desc: 'Child Link’s first blade, hidden inside the southwest boulder-maze crawlspace.',
    steps: ['Head to the fenced training yard on the southwest side of Kokiri Forest.', 'Crawl through the small hole in the fence.', 'Dodge the rolling boulder around the stone maze to open the chest at the far end.'] });
  add('kokiri', 'zk-shop', 'shop', 'Kokiri Shop (Deku Shield)', 'Kokiri Forest', 795, 290, {
    era: 'Child / Adult', req: '40 Rupees', itemImg: 'deku-shield',
    desc: 'Sells the Deku Shield (40 Rupees), Deku Nuts, Deku Sticks, and Recovery Hearts.',
    steps: ['Cut grass, lift rocks, and jump across the stepping stones in the brook to gather 40 Rupees.', 'Enter the northeast treehouse shop and purchase the Deku Shield.'] });
  add('kokiri', 'zk-gs1', 'skulltula', 'Gold Skulltula — Know-It-All House', 'Kokiri Forest', 550, 310, {
    era: 'Child', time: 'Night', req: 'Sword or Slingshot', itemImg: 'skulltula-token',
    desc: 'Clings to the back wall of the Know-It-All Brothers’ house at night.',
    steps: ['Wait until night (or play Sun’s Song) as Child Link.', 'Walk behind the westernmost house near the Hyrule Field exit and strike the Gold Skulltula.'] });
  add('kokiri', 'zk-gs2', 'skulltula', 'Gold Skulltula — House of Twins Roof', 'Kokiri Forest', 745, 515, {
    era: 'Adult', time: 'Night', req: 'Hookshot', itemImg: 'skulltula-token',
    desc: 'Crawls on the upper balcony of the House of Twins at night in the Adult era.',
    steps: ['Return to Kokiri Forest as Adult Link at night.', 'Hookshot or climb to the rooftop of the southeast House of Twins to grab the token.'] });
  add('kokiri', 'zk-bean1', 'grotto', 'Magic Bean Patch & Soil Skulltula', 'Kokiri Forest', 865, 360, {
    era: 'Child', req: 'Bottle of Bugs & Magic Bean', itemImg: 'magic-bean', photo: 'bean-kokiri',
    desc: 'Fresh soil beside the Kokiri Shop. Drop Bugs for a Gold Skulltula, then plant a Magic Bean.',
    steps: ['Catch Bugs in a Bottle under rocks near the shop.', 'Release Bugs onto the soft soil to flush out a Gold Skulltula.', 'Plant a Magic Bean to ride the sprouted leaf as Adult Link for Rupees.'] });
  add('kokiri', 'zk-grotto', 'grotto', 'Kokiri Forest Secret Grotto', 'Kokiri Forest', 665, 195, {
    era: 'Child / Adult', req: 'Song of Storms', itemImg: 'ocarina',
    desc: 'Pinwheel-marked hidden hole (visibly marked in Switch 2) near the Lost Woods ramp.',
    steps: ['Stand beside the pinwheel plant near the northwest Lost Woods ramp.', 'Play the Song of Storms to open the grotto and collect the chest inside.'] });

  // --- LOST WOODS (1600x703) ---
  add('lost-woods', 'ph-5', 'heart', 'Piece of Heart #5 — Skull Kid Ocarina Memory Game', 'Lost Woods', 595, 485, {
    era: 'Child', req: 'Fairy Ocarina', itemImg: 'heart-piece', photo: 'lost-woods',
    desc: 'Repeat three escalating Ocarina melodies with the two Skull Kids on the lower stump.',
    steps: ['From the Kokiri Forest entrance, go Right → Left → Right → Left → Left (or drop down below the archery target).', 'Step onto the tree stump facing the two Skull Kids and pull out your Ocarina.', 'Match all three note patterns cleanly to earn Piece of Heart #5.'] });
  add('lost-woods', 'ph-6', 'heart', 'Piece of Heart #6 — Saria’s Song Skull Kid', 'Lost Woods', 525, 290, {
    era: 'Child', req: "Saria's Song", itemImg: 'heart-piece', photo: 'lost-woods',
    desc: 'Play Saria’s Song for the lone Skull Kid immediately left of the Kokiri Forest entrance.',
    steps: ['Enter Lost Woods from Kokiri Forest and take the very first Left exit.', 'Hop onto the short stump in front of the Skull Kid and play Saria’s Song to receive Piece of Heart #6.'] });
  add('lost-woods', 'item-stick-up', 'item', 'Deku Stick & Nut Upgrades (Forest Stage)', 'Lost Woods', 1020, 445, {
    era: 'Child', req: 'Skull Mask & Mask of Truth', itemImg: 'skull-mask', photo: 'lost-woods',
    desc: 'Hidden grotto beside the butterfly patch where Deku Scrubs judge your masks for capacity upgrades.',
    steps: ['Follow Right → Left → Right → Left → Left to the room with boulders and butterflies.', 'Drop into the hidden hole tucked in the tall grass.', 'Wear the Skull Mask for the Deku Stick upgrade (20), and the Mask of Truth for the Deku Nut upgrade (40).'] });
  add('lost-woods', 'item-seed-up', 'item', 'Deku Seed Bullet Bag (40) — Target', 'Lost Woods', 685, 360, {
    era: 'Child', req: 'Fairy Slingshot', itemImg: 'slingshot',
    desc: 'Hit 100 points three times in a row on the hanging wooden target.',
    steps: ['Go Right from the Kokiri Forest entrance to find the hanging target.', 'Shoot the bullseye dead-center (100 points) three consecutive times for the Bigger Bullet Bag.'] });
  add('lost-woods', 'zk-bean2', 'grotto', 'Lost Woods Bean Patches & Skulltulas', 'Lost Woods', 865, 245, {
    era: 'Child / Adult', req: 'Bugs & Magic Beans', itemImg: 'magic-bean', photo: 'bean-lw',
    desc: 'Two fresh soil patches (near the Goron City shortcut and the Forest Stage room) holding Gold Skulltulas.',
    steps: ['Drop Bottled Bugs into both soft soil patches as Child Link for two Gold Skulltulas.', 'Plant a Magic Bean in the Forest Stage clearing to ride up to the Adult Gold Skulltula ledge.'] });

  // --- SACRED GROVE (1600x1142, renamed from Sacred Forest Meadow in Switch 2) ---
  add('sacred-grove', 'zk-forest', 'dungeon', 'Forest Temple Entrance', 'Sacred Grove', 855, 165, {
    era: 'Adult', req: 'Hookshot', openZone: 'd-forest', itemImg: 'forest-medallion', photo: 'forest-temple',
    desc: 'North temple archway above the stairs. Zoom in or click Open Map to open the Forest Temple.',
    steps: ['Run past the Moblin maze as Adult Link and learn Minuet of Forest from Sheik.', 'Hookshot the branch above the portal to enter.'] });
  add('sacred-grove', 'sg-gs', 'skulltula', 'Gold Skulltula — Maze East Wall', 'Sacred Grove', 885, 765, {
    era: 'Adult', time: 'Night', req: 'Hookshot', itemImg: 'skulltula-token',
    desc: 'High on the eastern stone wall of the hedge maze at night.',
    steps: ['Climb the ladder to the top of the Sacred Grove maze walls as Adult Link at night.', 'Walk to the east edge and Hookshot the Gold Skulltula on the wall across from you.'] });
  add('sacred-grove', 'sg-grotto', 'grotto', 'Sacred Grove Fairy & Wolfos Grottos', 'Sacred Grove', 845, 955, {
    era: 'Child / Adult', req: 'Bombs & Song of Storms', itemImg: 'ocarina',
    desc: 'Cracked-ground grotto at the entrance (Wolfos + chest) and Song of Storms Fairy Fountain in the maze.',
    steps: ['Bomb the visibly cracked ground right at the Wolfos entrance for a secret grotto.', 'Play Song of Storms near the ladder inside the maze for a Fairy Fountain.'] });

  // --- HYRULE FIELD (1600x1022) ---
  add('hyrule-field', 'ph-34', 'heart', 'Piece of Heart #34 — Gerudo Outcrop Time-Travel Chest (Switch 2)', 'Hyrule Field', 325, 480, {
    era: 'Adult → Child', req: 'Master Sword (Time Travel)', itemImg: 'heart-piece', photo: 'gerudo-valley',
    desc: 'NEW Switch 2 Time-Travel puzzle! Hidden under a rock outcropping near the road to Gerudo Valley.',
    steps: ['Visit the rock outcropping near the western Gerudo Valley path as Adult Link — the chest is empty.', 'Read the Fairy Note beside the chest about someone matching your description opening it.', 'Return to the Temple of Time, become Child Link, and open the now-unsealed chest for Piece of Heart #34!'] });
  add('hyrule-field', 'ph-35', 'heart', 'Piece of Heart #35 — Castle Moat Password Scrub (Switch 2)', 'Hyrule Field', 980, 185, {
    era: 'Adult → Child', req: 'Bombs & 100 Rupees', itemImg: 'heart-piece', photo: 'castle-gate',
    desc: 'NEW Switch 2 Time-Travel password puzzle! Grotto beside the lone tree east of Castle Town.',
    steps: ['As Adult Link, visit the lone tree on the east side of Hyrule Castle Town’s moat.', 'Read the Fairy Note to learn the secret password ("Sell somethin’, will ya?").', 'Return as Child Link, bomb the cracked grotto beside the tree, give the Business Scrub the password, and buy Piece of Heart #35 for 100 Rupees.'] });
  add('hyrule-field', 'ph-field-lake', 'heart', 'Piece of Heart — Lake Hylia Fence Grotto', 'Hyrule Field', 685, 865, {
    era: 'Child / Adult', req: 'Bombs & Iron Boots / Golden Scale', itemImg: 'heart-piece',
    desc: 'Deep-water grotto hidden inside the fenced square north of Lake Hylia.',
    steps: ['Bomb the cracked center of the square wooden fence north of Lake Hylia.', 'Drop into the grotto and sink with Iron Boots (or dive with the Golden Scale) to grab the Piece of Heart on the pool floor.'] });
  add('hyrule-field', 'item-bottle-poe', 'item', 'Empty Bottle #4 — 10 Big Poes', 'Hyrule Field', 835, 195, {
    era: 'Adult', req: 'Epona, Fairy Bow & Empty Bottle', itemImg: 'bottle',
    desc: 'Hunt all 10 Big Poes across Hyrule Field (clearly marked by bright purple lanterns in Switch 2!) and sell them to the Ghost Shop in Castle Town.',
    steps: ['Ride Epona across Hyrule Field and look for the bright purple Big Poe lanterns added in the Switch 2 remake.', 'Shoot each Big Poe with two Arrows while riding Epona and scoop its spirit into a Bottle.', 'Sell 10 Big Poes (1,000 points) to the Poe Collector in the Castle Town guardhouse for your 4th Bottle.'] });
  add('hyrule-field', 'hf-gs1', 'skulltula', 'Gold Skulltula — Kakariko Tree Grotto', 'Hyrule Field', 1185, 360, {
    era: 'Child / Adult', req: 'Bombs & Boomerang / Hookshot', itemImg: 'skulltula-token',
    desc: 'Inside a bombed grotto beside the single tree near the Kakariko River bridge.',
    steps: ['Bomb the cracked ground beside the lone tree near the Kakariko bridge.', 'Burn the cobwebs inside and grab the Gold Skulltula high on the wall.'] });
  add('hyrule-field', 'hf-gs2', 'skulltula', 'Gold Skulltula — Gerudo Valley Boulder Grotto', 'Hyrule Field', 385, 595, {
    era: 'Child / Adult', req: 'Bombs & Din’s Fire / Fire Arrows', itemImg: 'skulltula-token',
    desc: 'Hidden grotto inside the stone circle leading toward Gerudo Valley.',
    steps: ['Bomb the cracked center of the stone ring outside Gerudo Valley.', 'Burn the spider web blocking the alcove inside to defeat the Gold Skulltula.'] });

  // --- HYRULE CASTLE TOWN MARKET (1600x1028) ---
  add('market', 'ph-9', 'heart', 'Piece of Heart #9 — Bombchu Bowling Alley', 'Castle Town Market', 625, 435, {
    era: 'Child', req: 'Bomb Bag & 30 Rupees/play', itemImg: 'heart-piece', photo: 'bombchu-bowling',
    desc: 'Random grand prize at the Bombchu Bowling Alley on the west side of the Market.',
    steps: ['Clear Dodongo’s Cavern to unlock Bombchu Bowling.', 'Check the prize board above the counter — play when the Piece of Heart (or Bigger Bomb Bag!) is featured.', 'Send three Bombchus cleanly into the wall hole to win Piece of Heart #9.'] });
  add('market', 'ph-10', 'heart', 'Piece of Heart #10 — Richard the Dog', 'Castle Town Market', 610, 775, {
    era: 'Child', time: 'Night', req: 'None', itemImg: 'heart-piece', photo: 'back-alley',
    desc: 'Reunite the Back Alley lady with her white dog Richard at night.',
    steps: ['Enter Castle Town Market at night as Child Link.', 'Walk near the white dog roaming the Back Alley (Richard) so he follows you.', 'Lead him inside the Back Alley house to receive Piece of Heart #10.'] });
  add('market', 'ph-30', 'heart', 'Piece of Heart #30 — Treasure Chest Shop', 'Castle Town Market', 535, 640, {
    era: 'Child', time: 'Night', req: 'Lenses of Truth & 10 Rupees', itemImg: 'heart-piece', photo: 'back-alley',
    desc: 'Pick the key chest in five consecutive rooms using the Lenses of Truth.',
    steps: ['Clear Bottom of the Well for the Lenses of Truth.', 'Enter the Treasure Chest Shop in the Market at night and pay 10 Rupees.', 'Activate the Lenses of Truth in each room to spot the Small Key chest and reach the final Piece of Heart chest.'] });
  add('market', 'zm-tot', 'item', 'Temple of Time & Master Sword', 'Castle Town Market', 1175, 290, {
    era: 'Child / Adult', req: '3 Spiritual Stones & Song of Time', itemImg: 'master-sword',
    desc: 'Home of the Pedestal of Time. Pull the Master Sword to become Adult Link, or return it to revisit childhood.',
    steps: ['Play the Song of Time on the altar with all three Spiritual Stones to open the Door of Time.', 'Pull the Master Sword from the pedestal to jump 7 years forward.'] });
  add('market', 'zm-bazaar', 'shop', 'Market Bazaar (Hylian Shield)', 'Castle Town Market', 945, 420, {
    era: 'Child', req: '80 Rupees (or 40 w/ Zelda’s Letter)', itemImg: 'hylian-shield', photo: 'bazaar',
    desc: 'Sells the fireproof Hylian Shield, Deku Nuts, Arrows, and Recovery Hearts.',
    steps: ['Enter the Bazaar on the northeast side of the Market square.', 'Buy the Hylian Shield (or grab a free one from the Graveyard flower grave!).'] });
  add('market', 'zm-mask', 'shop', 'Happy Mask Shop', 'Castle Town Market', 935, 315, {
    era: 'Child', req: "Zelda's Letter", itemImg: 'keaton-mask',
    desc: 'Start and complete the entire Mask Trading Sequence (Keaton → Skull → Spooky → Bunny Hood → Mask of Truth).',
    steps: ['Borrow the Keaton Mask and sell it to the Kakariko Death Mountain gate guard.', 'Pay back the shopkeeper and repeat with Skull, Spooky, and Bunny Hood masks to unlock the Mask of Truth.'] });
  add('market', 'zm-shoot', 'shop', 'Market Shooting Gallery (Slingshot Upgrade)', 'Castle Town Market', 765, 315, {
    era: 'Child', req: 'Fairy Slingshot & 20 Rupees', itemImg: 'slingshot',
    desc: 'Hit all 10 popping Rupees for the Biggest Deku Seed Bullet Bag (50).',
    steps: ['Pay 20 Rupees as Child Link and shoot all 10 Rupees without missing more than 5 shots.'] });
  add('market', 'zm-bombchu', 'shop', 'Bombchu Shop (Back Alley)', 'Castle Town Market', 515, 765, {
    era: 'Child', time: 'Night', req: 'Bomb Bag', itemImg: 'bombchu', photo: 'bombchu-shop',
    desc: 'Sells Bombchus at night in the Market Back Alley.',
    steps: ['Enter the Back Alley at night and step through the glowing doorway to stock up on Bombchus.'] });
  add('market', 'zm-gs', 'skulltula', 'Gold Skulltula — Guardhouse Pot Room', 'Castle Town Market', 810, 885, {
    era: 'Child', req: 'None', itemImg: 'skulltula-token',
    desc: 'Smash the crate inside the Market entrance guardhouse (which becomes the Poe Collector’s shop as an Adult).',
    steps: ['Enter the small door inside the Market drawbridge gatehouse as Child Link.', 'Roll into the wooden crate in the corner to reveal the Gold Skulltula.'] });

  // --- HYRULE CASTLE (CHILD, 1600x1114) ---
  add('hyrule-castle', 'hc-zelda', 'item', "Princess Zelda & Zelda's Letter", 'Hyrule Castle', 780, 225, {
    era: 'Child', req: 'Wake Talon w/ Pocket Cucco', itemImg: 'ocarina', photo: 'castle-courtyard',
    desc: "Sneak past the courtyard guards to meet Princess Zelda, receive Zelda's Letter, and learn Zelda's Lullaby.",
    steps: ['Get the Pocket Egg from Malon outside the castle vines, wait for morning, and wake Talon by the moat.', 'Push the two milk crates into the moat and crawl through the water grate.', 'Sneak past the courtyard guards to meet Zelda at the inner window.'] });
  add('hyrule-castle', 'hc-fairy', 'fairy', "Din's Fire Great Fairy Fountain", 'Hyrule Castle', 945, 775, {
    era: 'Child', req: "Bombs & Zelda's Lullaby", itemImg: 'dins-fire', photo: 'castle-gate',
    desc: "Hidden behind the boulder on the dead-end right trail past the first castle gate.",
    steps: ['Bomb the boulder blocking the small cave to the right of the castle trail sign.', "Crawl inside and play Zelda's Lullaby to learn Din's Fire."] });
  add('hyrule-castle', 'hc-gs1', 'skulltula', 'Gold Skulltula — Castle Path Tree', 'Hyrule Castle', 965, 595, {
    era: 'Child', req: 'None', itemImg: 'skulltula-token',
    desc: 'Roll into the lone tree right beside the castle gate road.',
    steps: ['Walk past the sleeping Talon / first gate toward the castle moat.', 'Roll into the tree on the right side of the path to shake down the Gold Skulltula.'] });
  add('hyrule-castle', 'hc-gs2', 'skulltula', 'Gold Skulltula — Song of Storms Tree Grotto', 'Hyrule Castle', 625, 695, {
    era: 'Child', req: 'Song of Storms & Bombs', itemImg: 'skulltula-token',
    desc: 'Play Song of Storms beside the tree near the castle moat, then bomb the cracked wall inside.',
    steps: ['Play Song of Storms at the pinwheel spot beside the tree near the moat.', 'Drop into the grotto and bomb the cracked stone wall to find the Gold Skulltula.'] });

  // --- GANONDORF'S CASTLE EXTERIOR (ADULT, 1600x950) ---
  add('ganon-exterior', 'ge-ganon', 'dungeon', "Inside Ganondorf's Castle Entrance", "Ganondorf's Castle", 740, 295, {
    era: 'Adult', req: 'All 6 Medallions', openZone: 'd-ganon', itemImg: 'light-arrow', photo: 'ganon-bridge',
    desc: 'Cross the Rainbow Bridge into the final dungeon. Zoom in or tap Open Map to enter.',
    steps: ['Obtain all 6 Medallions and the Light Arrows from Temple of Time.', 'Walk to the moat edge to summon the Rainbow Bridge and enter the front iron gate.'] });
  add('ganon-exterior', 'ge-fairy', 'fairy', 'Double Defense Great Fairy Fountain', "Ganondorf's Castle", 985, 395, {
    era: 'Adult', req: "Golden Gauntlets & Zelda's Lullaby", itemImg: 'golden-gauntlets',
    desc: 'Behind the giant black obelisk on the eastern cliff path.',
    steps: ['Lift and toss the massive black pillar with the Golden Gauntlets.', "Play Zelda's Lullaby inside to halve all damage taken."] });
  add('ganon-exterior', 'ge-gs', 'skulltula', 'Gold Skulltula — Castle Ruins Archway', "Ganondorf's Castle", 735, 765, {
    era: 'Adult', req: 'Hookshot / Bow', itemImg: 'skulltula-token',
    desc: 'Crawls on the ruined stone arch right behind you as you enter the exterior.',
    steps: ['Walk onto the stone bridge and turn around to spot the Gold Skulltula on the ruined wall.'] });

  // --- LON LON RANCH (1600x863) ---
  add('lonlon', 'zl-ph', 'heart', 'Piece of Heart #1 — Silo Crate Maze', 'Lon Lon Ranch', 525, 650, {
    era: 'Child', req: 'None', itemImg: 'heart-piece', photo: 'lonlon-corral',
    desc: 'Inside the southwest stone silo behind a pushable milk-crate puzzle.',
    steps: ['Enter the tower-like stone shed at the southwest corner of the ranch.', 'Pull and push the wooden crates aside to uncover a small crawlspace.', 'Crawl through to collect Piece of Heart #1.'] });
  add('lonlon', 'zl-talon', 'item', 'Empty Bottle #1 — Talon’s Super Cucco Game', 'Lon Lon Ranch', 935, 290, {
    era: 'Child', req: '10 Rupees', itemImg: 'bottle',
    desc: 'Find Talon’s three Super Cuccos inside the ranch house within 30 seconds for a Bottle of Lon Lon Milk.',
    steps: ['Wake Talon at Hyrule Castle so he returns to Lon Lon Ranch.', 'Enter the ranch house (northeast), pay 10 Rupees, and pick up the three Super Cuccos before time runs out.'] });
  add('lonlon', 'zl-epona', 'item', 'Win Epona — Ingo’s Horse Race', 'Lon Lon Ranch', 825, 520, {
    era: 'Adult', req: "Epona's Song & 60 Rupees", itemImg: 'ocarina', photo: 'lonlon-corral',
    desc: 'Beat Ingo twice in a row on Epona, then jump the ranch fence to keep her forever.',
    steps: ['Pay Ingo 10 Rupees to ride, play Epona’s Song to summon Epona, and talk to Ingo while mounted to wager 50 Rupees.', 'Win two consecutive races around the corral (conserve carrots!).', 'Jump Epona over the locked ranch gate or outer stone wall to escape.'] });
  add('lonlon', 'zl-gs1', 'skulltula', 'Gold Skulltula — Ranch Tree', 'Lon Lon Ranch', 1055, 665, {
    era: 'Child', req: 'None', itemImg: 'skulltula-token',
    desc: 'Roll into the lone tree on the southeast edge of the corral.',
    steps: ['Roll into the tree inside the corral fence to knock the Gold Skulltula down.'] });
  add('lonlon', 'zl-gs2', 'skulltula', 'Gold Skulltula — Ranch House Window & Fence', 'Lon Lon Ranch', 885, 365, {
    era: 'Child', time: 'Night', req: 'Slingshot / Boomerang', itemImg: 'skulltula-token',
    desc: 'Two night-time Gold Skulltulas: one on the ranch house window and one on the outer corral wooden fence.',
    steps: ['Visit at night as Child Link and check the back window of Talon’s house and the outer east corral wall.'] });

  // --- KAKARIKO VILLAGE (1600x1085) ---
  add('kakariko', 'dg-well-area', 'dungeon', 'Bottom of the Well Entrance', 'Kakariko Village', 925, 575, {
    era: 'Child', req: 'Song of Storms', openZone: 'd-well', itemImg: 'lens', photo: 'well',
    desc: 'Drain the village well with Song of Storms as Child Link. Zoom in or tap Open Map to enter.',
    steps: ['Learn Song of Storms in the Windmill as Adult Link.', 'Return as Child Link, play Song of Storms inside the Windmill, then climb down the drained well.'] });
  add('kakariko', 'ph-2', 'heart', 'Piece of Heart #2 — Rooftop Man', 'Kakariko Village', 745, 525, {
    era: 'Child / Adult', req: 'Cucco (Child) or Hookshot (Adult)', itemImg: 'heart-piece',
    desc: 'Speak with the man sitting on the blue-roofed house.',
    steps: ['As Child Link, Cucco-glide over the fence near the Windmill, climb the ladder behind it, and glide to the blue roof.', 'Or as Adult Link, simply Hookshot the roof vines directly.'] });
  add('kakariko', 'ph-8', 'heart', 'Piece of Heart #8 — Impa’s House Cow Cage', 'Kakariko Village', 845, 765, {
    era: 'Child / Adult', req: 'Owl ride from Death Mountain Summit', itemImg: 'heart-piece',
    desc: 'Fly down with Kaepora Gaebora from Death Mountain Summit and drop onto the lower ledge into Impa’s house.',
    steps: ['Ride the owl from Death Mountain Trail summit to land on Impa’s roof.', 'Drop down to the front ledge and walk through the opening into the cow cage for Piece of Heart #8.'] });
  add('kakariko', 'ph-18', 'heart', 'Piece of Heart #18 — Windmill Upper Ledge', 'Kakariko Village', 1025, 555, {
    era: 'Adult', req: "Clear Dampé's Ghost Race", itemImg: 'heart-piece',
    desc: 'Sitting on the spinning wooden platform inside the Windmill, reached via Dampé’s exit.',
    steps: ['Finish Dampé’s Graveyard Race to exit onto the upper Windmill balcony.', 'Time your jump onto the spinning ledge to collect Piece of Heart #18 (or Boomerang it as Child Link).'] });
  add('kakariko', 'ph-23', 'heart', 'Piece of Heart #23 — 50 Gold Skulltula Reward', 'Kakariko Village', 670, 690, {
    era: 'Child / Adult', req: '50 Gold Skulltula Tokens', itemImg: 'heart-piece',
    desc: 'Visit the House of Skulltula after collecting 50 Tokens (also gives Adult’s Wallet at 10, Stone of Agony at 20, Giant’s Wallet at 30, Bombchus at 40).',
    steps: ['Collect 50 Gold Skulltula Tokens across Hyrule and speak to the freed father inside the House of Skulltula.'] });
  add('kakariko', 'item-bottle-cucco', 'item', 'Empty Bottle #2 — Anju’s Cucco Roundup', 'Kakariko Village', 715, 455, {
    era: 'Child', req: 'None', itemImg: 'bottle',
    desc: 'Toss all 7 wandering Cuccos back into Anju’s pen during the day.',
    steps: ['Collect all 7 Cuccos around Kakariko (including the one in the crate, behind the Windmill fence, and near the Death Mountain gate).', 'Speak with Anju by the pen to receive Empty Bottle #2.'] });
  add('kakariko', 'item-quiver-kak', 'item', 'Bigger Quiver (40) — Kakariko Shooting Gallery', 'Kakariko Village', 775, 620, {
    era: 'Adult', req: 'Fairy Bow & 20 Rupees', itemImg: 'quiver',
    desc: 'Hit all 10 targets in the Adult Kakariko Shooting Gallery.',
    steps: ['Enter the Shooting Gallery east of the House of Skulltula as Adult Link and hit all 10 Rupees.'] });
  add('kakariko', 'kak-gs', 'skulltula', 'Gold Skulltulas — Village Night Hotspots (5)', 'Kakariko Village', 835, 435, {
    era: 'Child / Adult', time: 'Night', req: 'Slingshot / Hookshot', itemImg: 'skulltula-token',
    desc: 'Tree near entrance (roll), House of Skulltula wall, construction site bricks, lookout tower ladder, and Impa’s roof (Adult).',
    steps: ['Roll into the entrance tree anytime.', 'At night, check the House of Skulltula wall, the brick foundation, the tall watchtower ladder, and (as Adult) Impa’s house roof.'] });

  // --- KAKARIKO GRAVEYARD (1600x612) ---
  add('graveyard', 'gy-shadow', 'dungeon', 'Shadow Temple Entrance', 'Kakariko Graveyard', 1375, 310, {
    era: 'Adult', req: "Nocturne of Shadow & Din's Fire", openZone: 'd-shadow', itemImg: 'shadow-medallion', photo: 'shadow-temple',
    desc: 'Upper cliff entrance reached via Nocturne of Shadow. Zoom in or tap Open Map to enter.',
    steps: ['Play Nocturne of Shadow to warp to the upper cliff.', "Stand on the center pedestal and cast Din's Fire to light every torch and open the temple doors."] });
  add('graveyard', 'item-hookshot', 'item', 'Hookshot — Dampé’s Ghost Race', 'Kakariko Graveyard', 540, 265, {
    era: 'Adult', req: 'Adult Link', itemImg: 'hookshot', photo: 'dampe-race',
    desc: 'Pull back Dampé’s flower grave on the northwest side and follow his ghost to the finish.',
    steps: ['Pull the gravestone with flowers on the left side of the Graveyard as Adult Link.', 'Chase Dampé’s ghost through the underground course while dodging his flames to claim the Hookshot chest.'] });
  add('graveyard', 'ph-3', 'heart', 'Piece of Heart #3 — Dampé’s Heart-Pounding Gravedigging', 'Kakariko Graveyard', 745, 360, {
    era: 'Child', time: 'Night (18:00–21:00)', req: '10 Rupees/dig', itemImg: 'heart-piece', photo: 'dampe-shack',
    desc: 'Have Dampé dig soft soil patches at dusk. Much faster in the Switch 2 remake!',
    steps: ['Visit the Graveyard between 18:00 and 21:00 as Child Link.', 'Pay Dampé 10 Rupees on soft dirt patches — if he says he hit "something hard", pay to dig deeper for Piece of Heart #3.'] });
  add('graveyard', 'ph-4', 'heart', 'Piece of Heart #4 — ReDead Tomb', 'Kakariko Graveyard', 875, 195, {
    era: 'Child / Adult', req: "Sun's Song", itemImg: 'heart-piece',
    desc: 'Pull the back-right flower gravestone, drop inside, and play Sun’s Song on the center dais.',
    steps: ['Pull the grave in the back-right row.', "Defeat the ReDead and play Sun's Song to spawn the chest with Piece of Heart #4."] });
  add('graveyard', 'ph-17', 'heart', 'Piece of Heart #17 — Magic Bean Crate Ledge', 'Kakariko Graveyard', 620, 485, {
    era: 'Child → Adult', req: 'Magic Bean', itemImg: 'heart-piece', photo: 'bean-grave',
    desc: 'Plant a Magic Bean in the Graveyard soil as Child Link and ride it up as Adult Link.',
    steps: ['Plant a Magic Bean in the soft soil left of the entrance as Child Link (drop Bugs first for a Gold Skulltula!).', 'Return as Adult Link, ride the leaf to the high cliff ledge, and smash the wooden crate for Piece of Heart #17.'] });
  add('graveyard', 'ph-19', 'heart', 'Piece of Heart #19 — Dampé’s Race Under 1:00', 'Kakariko Graveyard', 585, 225, {
    era: 'Adult', req: 'Beat Dampé’s Race once', itemImg: 'heart-piece', photo: 'dampe-race',
    desc: 'Race Dampé’s ghost a second time and finish in under 1 minute.',
    steps: ['Re-enter Dampé’s grave, stick closely behind him using rolls and Longshot/Hookshot, and finish under 1:00.'] });

  // --- DEATH MOUNTAIN TRAIL (1600x1060) ---
  add('deathmountain', 'dmt-dodongo', 'dungeon', "Dodongo's Cavern Entrance", 'Death Mountain Trail', 835, 760, {
    era: 'Child', req: "Goron's Bracelet", openZone: 'd-dodongo', itemImg: 'goron-ruby', photo: 'dodongo-entrance',
    desc: 'Blast the boulder from the ledge above. Zoom in or tap Open Map to enter Dodongo’s Cavern.',
    steps: ['Lift the Bomb Flower on the upper ledge with Goron’s Bracelet and drop it over the fence onto the entrance boulder.'] });
  add('deathmountain', 'ph-21', 'heart', 'Piece of Heart #21 — Dodongo Cavern Magic Bean Roof', 'Death Mountain Trail', 875, 705, {
    era: 'Child → Adult', req: 'Magic Bean', itemImg: 'heart-piece', photo: 'bean-dmt',
    desc: 'Plant a Magic Bean beside Dodongo’s Cavern as Child Link and ride it up as Adult Link (Switch 2 requires the bean plant).',
    steps: ['Drop Bugs into the soil beside Dodongo’s Cavern for a Gold Skulltula, then plant a Magic Bean.', 'Return as Adult Link and ride the leaf onto the cavern roof for Piece of Heart #21.'] });
  add('deathmountain', 'item-biggoron', 'item', "Biggoron's Sword (Summit)", 'Death Mountain Trail', 890, 215, {
    era: 'Adult', req: 'Complete Biggoron Trading Chain', itemImg: 'biggoron-sword', photo: 'death-mountain',
    desc: 'Unbreakable two-handed sword dealing double Master Sword damage. Trade Claim Check to Biggoron at the summit.',
    steps: ['Follow the full Biggoron Trading Chain in the Guides tab (Pocket Egg → Eye Drops → Claim Check).', 'Play Sun’s Song 6 times (3 days) and hand the Claim Check to Biggoron for Biggoron’s Sword!'] });
  add('deathmountain', 'dmt-gs', 'skulltula', 'Gold Skulltulas — Red Boulders (2)', 'Death Mountain Trail', 855, 455, {
    era: 'Adult', time: 'Night', req: 'Megaton Hammer', itemImg: 'skulltula-token',
    desc: 'Smash the red boulders halfway up the trail and near the summit at night.',
    steps: ['Use the Megaton Hammer on the red boulders along the trail (and the bombable wall near the Kakariko gate as Child/Adult) for Gold Skulltulas.'] });

  // --- GORON CITY (1600x1004) ---
  add('goron-city', 'item-bracelet', 'item', "Goron's Bracelet — Darunia's Room", 'Goron City', 840, 200, {
    era: 'Child', req: "Zelda's Lullaby & Saria's Song", itemImg: 'goron-bracelet', photo: 'darunia-room',
    desc: 'Lets Child Link lift Bomb Flowers to open Dodongo’s Cavern.',
    steps: ["Play Zelda's Lullaby on the rug at the bottom floor to open Darunia's Chamber.", "Play Saria's Song for Darunia to receive the Goron's Bracelet."] });
  add('goron-city', 'ph-7', 'heart', 'Piece of Heart #7 — Spinning Giant Pot', 'Goron City', 845, 520, {
    era: 'Child', req: 'Bomb Bag & Deku Sticks / Din’s Fire', itemImg: 'heart-piece',
    desc: 'Light all lower torches to spin the giant Goron vase, then toss a Bomb inside from 2F.',
    steps: ['Light every unlit torch on the bottom floor around Darunia’s door.', 'Climb to the second tier and throw a Bomb into the spinning giant pot when the happy face turns toward you.'] });
  add('goron-city', 'item-goron-tunic', 'item', 'Goron Tunic & Bigger Bomb Bag (30)', 'Goron City', 865, 650, {
    era: 'Child & Adult', req: 'Bomb Bag', itemImg: 'goron-tunic',
    desc: 'Stop the rolling Goron with a Bomb: as Child Link for the Bigger Bomb Bag (30), and as Adult Link for the free Goron Tunic!',
    steps: ['Place a Bomb in the path of the rolling Goron on the middle/lower rings.', 'Speak to him once he stops to earn the Bigger Bomb Bag (Child) or Goron Tunic (Adult).'] });
  add('goron-city', 'gc-gs', 'skulltula', 'Gold Skulltulas — Boulder Maze & Center Platform', 'Goron City', 610, 620, {
    era: 'Child & Adult', req: 'Bombs / Hammer', itemImg: 'skulltula-token',
    desc: 'Child: crate inside the northwest boulder maze. Adult: back of the center hanging platform.',
    steps: ['Clear the northwest boulder maze as Child Link and smash the far crate.', 'As Adult Link, check the back of the central stone platform.'] });

  // --- DEATH MOUNTAIN CRATER (1600x1082) ---
  add('dm-crater', 'dmc-fire', 'dungeon', 'Fire Temple Entrance', 'Death Mountain Crater', 835, 315, {
    era: 'Adult', req: 'Goron Tunic & Hookshot', openZone: 'd-fire', itemImg: 'fire-medallion', photo: 'fire-temple',
    desc: 'Descend the ladder behind the Bolero warp pad. Zoom in or tap Open Map to open the Fire Temple.',
    steps: ['Cross the broken bridge with Hookshot, learn Bolero of Fire, and climb down into the Fire Temple.'] });
  add('dm-crater', 'ph-22', 'heart', 'Piece of Heart #22 — Crater Wall Alcove', 'Death Mountain Crater', 790, 740, {
    era: 'Child / Adult', req: 'Goron Tunic (or quick climb)', itemImg: 'heart-piece', photo: 'dm-crater',
    desc: 'Tucked in a wall niche between two climbable grates on the south rim.',
    steps: ['Enter from Death Mountain Summit and drop off the south rim onto the climbable grates.', 'Climb down into the alcove holding Piece of Heart #22.'] });
  add('dm-crater', 'ph-24', 'heart', 'Piece of Heart #24 — Volcano Pillar Magic Bean', 'Death Mountain Crater', 705, 485, {
    era: 'Child → Adult', req: 'Bolero of Fire & Magic Bean', itemImg: 'heart-piece',
    desc: 'Warp as Child Link with Bolero of Fire, plant a Magic Bean, and ride it up as Adult Link.',
    steps: ['Play Bolero of Fire as Child Link, drop Bugs for a Gold Skulltula, and plant a Magic Bean in the soft soil.', 'Return as Adult Link and ride the leaf onto the central volcanic spire for Piece of Heart #24.'] });
  add('dm-crater', 'ph-36', 'heart', 'Piece of Heart #36 — Relocated Ice Cavern Scrub (Switch 2!)', 'Death Mountain Crater', 630, 560, {
    era: 'Child', req: '100 Rupees (enter from Summit!)', itemImg: 'heart-piece', photo: 'dm-crater',
    desc: 'MAJOR Switch 2 change! The missing Ice Cavern Piece of Heart moved to a Business Scrub deep inside Death Mountain Crater.',
    steps: ['Heal at the Death Mountain Summit Great Fairy and enter the Crater from the Summit as Child Link (do NOT warp).', 'Run deep along the left rim before the heat timer expires.', 'Find the fireproof Business Scrub and buy Piece of Heart #36 for 100 Rupees!'] });

  // --- ZORA'S RIVER (1600x750) ---
  add('zora-river', 'ph-11', 'heart', 'Piece of Heart #11 — Lower River Pillar', 'Zora’s River', 695, 435, {
    era: 'Child / Adult', req: 'Cucco (Child) or Hover Boots (Adult)', itemImg: 'heart-piece',
    desc: 'Perched on a high stone pillar halfway up the river.',
    steps: ['Carry the Cucco from the river entrance across the gap, climb the vines, and grab the grotto Cucco.', 'Flutter-jump onto the tall river pillar for Piece of Heart #11.'] });
  add('zora-river', 'ph-12', 'heart', 'Piece of Heart #12 — Upper Waterfall Ledge', 'Zora’s River', 1295, 365, {
    era: 'Child / Adult', req: 'Cucco (Child) or Hover Boots (Adult)', itemImg: 'heart-piece',
    desc: 'High rock ledge overlooking the final bend before the Zora’s Domain waterfall.',
    steps: ['Continue up the river with the Cucco to the multi-level waterfall cliff.', 'Glide back down-river onto the isolated ledge for Piece of Heart #12.'] });
  add('zora-river', 'ph-28', 'heart', 'Piece of Heart #28 — Frogs Song of Storms', 'Zora’s River', 915, 455, {
    era: 'Child', req: 'Song of Storms', itemImg: 'heart-piece', photo: 'frogs',
    desc: 'Stand on the wooden log above the five frogs and play the Song of Storms.',
    steps: ['Learn Song of Storms as Adult Link, return as Child Link, and play it for the Fabulous Five Froggish Tenors for Piece of Heart #28.'] });
  add('zora-river', 'ph-29', 'heart', 'Piece of Heart #29 — Frog Choir Bug-Catching Game', 'Zora’s River', 945, 420, {
    era: 'Child', req: 'All 5 Non-Warp Ocarina Songs', itemImg: 'heart-piece', photo: 'frogs',
    desc: 'Grow all five frogs with Zelda’s Lullaby, Epona’s, Saria’s, Sun’s, and Song of Time, then beat their rhythm game.',
    steps: ['Play all five non-warp songs so all five frogs grow huge.', 'Complete their butterfly-catching note game to earn Piece of Heart #29.'] });
  add('zora-river', 'zr-bean', 'grotto', 'Magic Bean Seller & Soil Patch', 'Zora’s River', 540, 495, {
    era: 'Child', req: 'Rupees (10–100 per bean)', itemImg: 'magic-bean', photo: 'bean-zr',
    desc: 'Buy all 10 Magic Beans from the chubby seller by the fence and plant one right beside him.',
    steps: ['Stock up on Magic Beans early (price rises by 10 Rupees each) and plant one in the soft soil right beside him.'] });

  // --- ZORA'S DOMAIN (1600x903) ---
  add('zora', 'item-silver-scale', 'item', 'Silver Scale — Zora Diving Game', "Zora's Domain", 865, 555, {
    era: 'Child', req: '20 Rupees', itemImg: 'silver-scale', photo: 'zora-audience',
    desc: 'Dive off the waterfall top and collect all 5 Rupees within 50 seconds.',
    steps: ['Speak to the Zora at the top of the waterfall and pay 20 Rupees.', 'Collect all five Rupees underwater and climb back up to receive the Silver Scale.'] });
  add('zora', 'ph-13', 'heart', 'Piece of Heart #13 — Waterfall Torch Challenge', "Zora's Domain", 635, 365, {
    era: 'Child', req: 'Deku Sticks', itemImg: 'heart-piece',
    desc: 'Light every unlit torch from King Zora’s chamber down to the two behind the waterfall.',
    steps: ['Light a Deku Stick from King Zora’s braziers and light all torches along the ramps.', 'Jump into the shallow water behind the waterfall to light the final two torches and spawn the chest.'] });
  add('zora', 'item-zora-tunic', 'item', 'Zora Tunic — Thaw King Zora', "Zora's Domain", 560, 675, {
    era: 'Adult', req: 'Bottle of Blue Fire (Ice Cavern)', itemImg: 'zora-tunic', photo: 'zora-audience',
    desc: 'Pour Blue Fire onto the Red Ice encasing King Zora to receive the free Zora Tunic.',
    steps: ['Bottle Blue Fire inside the Ice Cavern.', 'Pour it on King Zora to thaw him and earn the Zora Tunic (underwater breathing).'] });
  add('zora', 'zz-gs', 'skulltula', 'Gold Skulltula — Frozen Waterfall Wall', "Zora's Domain", 1075, 595, {
    era: 'Adult', time: 'Night', req: 'Hookshot', itemImg: 'skulltula-token',
    desc: 'Clings to the left wall beside the frozen waterfall at night.',
    steps: ['Stand on the upper ledge near the frozen waterfall at night as Adult Link and Hookshot the Gold Skulltula.'] });

  // --- ZORA'S FOUNTAIN (1600x1015) ---
  add('zora-fountain', 'zf-jabu', 'dungeon', "Inside Jabu-Jabu's Belly Entrance", "Zora's Fountain", 1010, 465, {
    era: 'Child', req: 'Bottle of Fish', openZone: 'd-jabu', itemImg: 'zora-sapphire', photo: 'jabu',
    desc: 'Release a bottled Fish in front of Lord Jabu-Jabu. Zoom in or tap Open Map to enter.',
    steps: ['Scoop a Fish from the shallow water in Zora’s Domain or Fountain and drop it before Jabu-Jabu.'] });
  add('zora-fountain', 'zf-ice', 'dungeon', 'Ice Cavern Entrance', "Zora's Fountain", 740, 210, {
    era: 'Adult', req: 'Adult Link', openZone: 'd-ice', itemImg: 'iron-boots', photo: 'ice-cavern',
    desc: 'Cross the floating icebergs on the north side of Adult Zora’s Fountain. Zoom in or tap Open Map to enter.',
    steps: ['Hop carefully across the ice floes along the north shore to enter the Ice Cavern.'] });
  add('zora-fountain', 'ph-25', 'heart', 'Piece of Heart #25 — Floating Iceberg', "Zora's Fountain", 1185, 535, {
    era: 'Adult', req: 'Adult Link', itemImg: 'heart-piece',
    desc: 'Sitting in the open on a floating ice floe on the east side of the fountain.',
    steps: ['Jump across the floating ice platforms toward the southeast side of the frozen fountain to grab Piece of Heart #25.'] });
  add('zora-fountain', 'ph-26', 'heart', 'Piece of Heart #26 — Underwater Fountain Floor', "Zora's Fountain", 965, 650, {
    era: 'Adult', req: 'Iron Boots & Zora Tunic', itemImg: 'heart-piece',
    desc: 'Rests on the deep underwater floor beneath the ice floes.',
    steps: ['Equip the Zora Tunic and Iron Boots after exiting the Ice Cavern and sink straight to the bottom for Piece of Heart #26.'] });
  add('zora-fountain', 'zf-gs', 'skulltula', 'Gold Skulltulas — Tree, Log & Silver Gauntlets Cave', "Zora's Fountain", 1045, 815, {
    era: 'Child & Adult', time: 'Night', req: 'Silver Gauntlets (for 3rd)', itemImg: 'skulltula-token',
    desc: 'Three tokens: roll the southeast tree (Child), climb the wall past the log (Child), and lift the giant grey boulder (Adult w/ Silver Gauntlets).',
    steps: ['Check the southeast island tree and northeast cliff wall at night as Child Link.', 'As Adult Link with Silver Gauntlets, lift the massive boulder on the southeast shore to reach the hidden Skulltula cave.'] });

  // --- LAKE HYLIA (1600x940) ---
  add('lakehylia', 'lh-water', 'dungeon', 'Water Temple Entrance', 'Lake Hylia', 740, 610, {
    era: 'Adult', req: 'Iron Boots & Zora Tunic', openZone: 'd-water', itemImg: 'water-medallion', photo: 'water-temple',
    desc: 'Submerged beneath the central island. Zoom in or tap Open Map to open the Water Temple.',
    steps: ['Sink with Iron Boots beneath the Serenade warp island and Hookshot the blue crystal switch above the bars.'] });
  add('lakehylia', 'item-bottle-ruto', 'item', "Empty Bottle #3 — Ruto's Letter", 'Lake Hylia', 610, 445, {
    era: 'Child', req: 'Silver Scale', itemImg: 'bottle',
    desc: 'Dive to the lakebed right in front of the Zora’s Domain shortcut tunnel.',
    steps: ['Swim out from the Zora’s Domain underwater shortcut as Child Link with the Silver Scale.', 'Dive down to scoop up the glowing Bottle containing Ruto’s Letter.'] });
  add('lakehylia', 'ph-14', 'heart', 'Piece of Heart #14 — Child Fishing Pond (55cm+)', 'Lake Hylia', 1125, 625, {
    era: 'Child', req: '20 Rupees', itemImg: 'heart-piece', photo: 'fishing-hole',
    desc: 'Catch a fish 55cm or longer at the Fishing Pond as Child Link.',
    steps: ['Pay 20 Rupees at the east Fishing Hole and cast near the submerged logs.', 'Reel in a 55cm+ lunker to win Piece of Heart #14.'] });
  add('lakehylia', 'item-golden-scale', 'item', 'Golden Scale — Adult Fishing Pond (65cm+)', 'Lake Hylia', 1165, 580, {
    era: 'Adult', req: '20 Rupees', itemImg: 'golden-scale', photo: 'fishing-hole',
    desc: 'Catch a fish 65cm or longer as Adult Link to win the Golden Scale.',
    steps: ['Return to the Fishing Hole as Adult Link and hook the biggest fish near the center log (Sinking Lure optional!).'] });
  add('lakehylia', 'ph-20', 'heart', 'Piece of Heart #20 — Lakeside Lab Roof (Magic Bean)', 'Lake Hylia', 835, 295, {
    era: 'Child → Adult', req: 'Magic Bean', itemImg: 'heart-piece', photo: 'bean-lh',
    desc: 'Plant a Magic Bean outside the Lakeside Laboratory as Child Link and ride it to the roof as Adult Link.',
    steps: ['Plant a Magic Bean in the soil beside the lab as Child Link (drop Bugs first for a Gold Skulltula).', 'Ride the Adult leaf to the lab roof and climb the ladder for Piece of Heart #20.'] });
  add('lakehylia', 'ph-27', 'heart', 'Piece of Heart #27 — Lakeside Lab Tank Dive', 'Lake Hylia', 810, 345, {
    era: 'Adult', req: 'Golden Scale', itemImg: 'heart-piece',
    desc: 'Dive to the very bottom of the scientist’s tank using the Golden Scale (no Iron Boots!).',
    steps: ['Enter the Lakeside Laboratory with the Golden Scale equipped, dive to touch the tank floor, then speak to the professor.'] });
  add('lakehylia', 'item-fire-arrows', 'item', 'Fire Arrows — Shoot the Morning Sun', 'Lake Hylia', 785, 650, {
    era: 'Adult', time: 'Sunrise', req: 'Clear Water Temple & Fairy Bow', itemImg: 'fire-arrow',
    desc: 'Stand on the central warp island after refilling Lake Hylia and shoot an Arrow directly into the rising sun.',
    steps: ['Clear the Water Temple to restore Lake Hylia’s water.', 'Play Sun’s Song until dawn, stand on the stone tablet on the central island, and fire an Arrow straight into the rising sun.', 'Swim to the small west island to claim the Fire Arrows.'] });

  // --- GERUDO VALLEY (1600x1144) ---
  add('gerudo', 'ph-15', 'heart', 'Piece of Heart #15 — River Ledge Crate', 'Gerudo Valley', 765, 645, {
    era: 'Child', req: 'Cucco', itemImg: 'heart-piece', photo: 'gerudo-valley',
    desc: 'Flutter with the Cucco from the cliff left of the bridge down to the southwest crate ledge.',
    steps: ['Pick up the Cucco near the bridge entrance and glide down to the southwest ledge.', 'Smash the wooden crate to reveal Piece of Heart #15.'] });
  add('gerudo', 'ph-16', 'heart', 'Piece of Heart #16 — Behind the Waterfall', 'Gerudo Valley', 810, 375, {
    era: 'Child / Adult', req: 'Cucco (Child) or Longshot (Adult)', itemImg: 'heart-piece',
    desc: 'Hidden inside an alcove right behind the northern canyon waterfall.',
    steps: ['Glide with the Cucco from the bridge toward the northern waterfall platform (or climb the ladder from the river below).', 'Walk behind the waterfall curtain to grab Piece of Heart #16.'] });
  add('gerudo', 'gv-bean', 'grotto', 'Gerudo Valley Bean Patch & Skulltulas', 'Gerudo Valley', 710, 485, {
    era: 'Child & Adult', req: 'Bugs & Magic Bean', itemImg: 'magic-bean', photo: 'bean-gv',
    desc: 'Soft soil by the cow platform below the canyon (drop Bugs for a Skulltula), plus night Skulltulas behind the carpenters’ tent and rock pillar.',
    steps: ['Drop Bugs on the canyon-floor soil for a Gold Skulltula and plant a Magic Bean.', 'At night as Adult Link, Hookshot the Skulltulas behind the carpenters’ tent and on the stone arch.'] });

  // --- GERUDO'S FORTRESS (1600x1092) ---
  add('gerudo-fortress', 'gf-gtg', 'dungeon', 'Gerudo Training Ground Entrance', "Gerudo's Fortress", 735, 360, {
    era: 'Adult', req: 'Gerudo Pass & 10 Rupees', openZone: 'd-gtg', itemImg: 'ice-arrow', photo: 'gtg',
    desc: 'Western gate inside the fortress courtyard. Zoom in or tap Open Map to open the Training Ground.',
    steps: ['Rescue all 4 carpenters to earn the Gerudo Pass, then pay the guard 10 Rupees.'] });
  add('gerudo-fortress', 'item-gerudo-pass', 'item', 'Gerudo Pass — Rescue 4 Carpenters', "Gerudo's Fortress", 685, 425, {
    era: 'Adult', req: 'Fairy Bow or Hookshot', itemImg: 'gerudo-card', photo: 'gerudo-fortress',
    desc: 'Defeat the four Gerudo swordswomen guarding the carpenters to earn free passage to the Mirage Desert.',
    steps: ['Stun patrolling guards with Arrows or Hookshot, infiltrate the four cells, and defeat each Gerudo Guard for her Small Key.'] });
  add('gerudo-fortress', 'ph-31', 'heart', 'Piece of Heart #31 — Rooftop Longshot Chest', "Gerudo's Fortress", 790, 290, {
    era: 'Adult', req: 'Longshot (or Scarecrow Song)', itemImg: 'heart-piece',
    desc: 'Sitting in a chest on the high eastern fortress roof.',
    steps: ['Climb the ladder outside the cell where you were jailed to reach the high roof.', 'Look east and Longshot straight onto the chest holding Piece of Heart #31.'] });
  add('gerudo-fortress', 'ph-32', 'heart', 'Piece of Heart #32 & Biggest Quiver — Horseback Archery', "Gerudo's Fortress", 1125, 595, {
    era: 'Adult', req: 'Epona, Fairy Bow & Gerudo Pass', itemImg: 'quiver',
    desc: 'Score 1,000+ points for Piece of Heart #32, and 1,500+ points for the Biggest Quiver (50)!',
    steps: ['Ride Epona into the southern archery range and pay 20 Rupees.', 'Aim for the bullseyes and pots — hit 1,000+ for Piece of Heart #32 and 1,500+ for the Biggest Quiver.'] });

  // --- MIRAGE DESERT (1600x774, Switch 2 name for Haunted Wasteland) ---
  add('mirage-desert', 'md-gs', 'skulltula', 'Gold Skulltula — Stone Ruins Shelter', 'Mirage Desert', 790, 415, {
    era: 'Adult', req: 'Lenses of Truth', itemImg: 'skulltula-token',
    desc: 'Inside the half-buried stone shelter halfway across the sandstorm (where you summon the Poe Guide).',
    steps: ['Follow the red flags across the river of sand using Longshot or Hover Boots.', 'Drop into the stone ruins shelter to grab the Gold Skulltula before following the Poe Guide with Lenses of Truth.'] });

  // --- EVIL DESERT COLOSSUS (1600x969) ---
  add('desert-colossus', 'dc-spirit', 'dungeon', 'Spirit Temple Entrance', 'Evil Desert Colossus', 425, 485, {
    era: 'Child & Adult', req: 'Requiem of Spirit', openZone: 'd-spirit', itemImg: 'spirit-medallion', photo: 'spirit-temple',
    desc: 'Giant sandstone goddess statue. Zoom in or tap Open Map to open the Spirit Temple.',
    steps: ['Enter as Adult Link and step out to learn Requiem of Spirit, then return as Child Link for the left wing first.'] });
  add('desert-colossus', 'ph-33', 'heart', 'Piece of Heart #33 — Stone Arch Magic Bean', 'Evil Desert Colossus', 615, 560, {
    era: 'Child → Adult', req: 'Requiem of Spirit & Magic Bean', itemImg: 'heart-piece', photo: 'desert-colossus',
    desc: 'Plant a Magic Bean beside the Spirit Temple entrance as Child Link and ride it to the stone arch as Adult Link.',
    steps: ['Drop Bugs into the soil beside the Spirit Temple entrance for a Gold Skulltula, then plant a Magic Bean.', 'Return as Adult Link and ride the leaf onto the sandstone arch for Piece of Heart #33.'] });
  add('desert-colossus', 'dc-gs', 'skulltula', 'Gold Skulltulas — Oasis Palm & Ridge', 'Evil Desert Colossus', 725, 845, {
    era: 'Adult', time: 'Night', req: 'Hookshot & Magic Bean', itemImg: 'skulltula-token',
    desc: 'One on a palm tree by the dry oasis; a second on the high rocky ridge reached by the Magic Bean.',
    steps: ['Visit at night as Adult Link, Hookshot the palm tree token by the oasis, and ride the Magic Bean up to the north ridge for the second.'] });

  // ===== 3. DUNGEON COLLECTIBLES (PER FLOOR!) =====
  // Deku Tree (1F has exact Switch 2 minimap 558x557 -> exact x,y; other floors use floor-card list)
  add('d-deku', 'd-deku-1f-web', 'grotto', 'Central Spider Web Drop', 'Inside the Deku Tree (1F)', 282, 275, {
    floor: '1F', era: 'Child', req: 'Jump from 2F/3F', photo: 'deku-1f',
    desc: 'Climb the vines to 2F/3F and jump straight through this center web to reach B1.',
    steps: ['Climb the vines on the east wall to 2F and grab the Slingshot.', 'Jump from the 2F/3F ledge onto the center web to punch through into B1.'] });
  add('d-deku', 'd-deku-slingshot', 'item', 'Fairy Slingshot', 'Inside the Deku Tree (2F)', 280, 220, {
    floor: '2F', era: 'Child', req: 'Deku Shield', itemImg: 'slingshot', photo: 'deku-2f',
    desc: 'Key dungeon item! Lets Child Link shoot eye switches, ladders, and Queen Gohma’s eye.',
    steps: ['Bounce the Deku Scrub’s nut back with your Deku Shield on 2F.', 'Cross the falling platform room and open the big chest for the Fairy Slingshot.', 'Shoot the ladder above the exit door to climb back down.'] });
  add('d-deku', 'd-deku-gs-compass', 'skulltula', 'Gold Skulltula — 2F Compass Room', 'Inside the Deku Tree (2F)', 340, 260, {
    floor: '2F', era: 'Child', req: 'Slingshot', itemImg: 'skulltula-token', photo: 'deku-2f',
    desc: 'Crawls on the upper wall of the Compass side room on 2F.',
    steps: ['Enter the Compass room on 2F, defeat the Skulltula on the wall, and climb up to grab the token.'] });
  add('d-deku', 'd-deku-gs-b1', 'skulltula', 'Gold Skulltulas — B1 Vines, Grate & Bomb Room (3)', 'Inside the Deku Tree (B1)', 260, 280, {
    floor: 'B1', era: 'Child', req: 'Slingshot & Bombs (for 3rd)', itemImg: 'skulltula-token', photo: 'deku-b1',
    desc: 'One on the B1 climbing vines, one on the metal grate near the torch, and a third behind a bombable wall (revisit with Bombs!).',
    steps: ['Shoot the vines and grate Skulltulas during your first clear.', 'Return after Dodongo’s Cavern with Bombs and Boomerang to blast the hidden B1 wall for the 4th Deku Tree token.'] });
  add('d-deku', 'zk-hc-gohma', 'heart', 'Heart Container — Queen Gohma', 'Inside the Deku Tree (B2)', 280, 280, {
    floor: 'B2', era: 'Child', req: 'Fairy Slingshot & Kokiri Sword', itemImg: 'heart-container', photo: 'deku-b2',
    desc: 'Defeat Parasitic Armored Arachnid Queen Gohma on B2. Switch 2: Gohma covers its eye with mandibles when not vulnerable.',
    steps: ['Solve the 2-3-1 Deku Scrub order on B2 to open the Boss Door.', 'Look up at the ceiling to start the fight. Wait for Gohma’s eye to flash red (uncovered), stun it with a Deku Nut or Slingshot, and slash with the Kokiri Sword.', 'Collect the Heart Container and step into the blue warp for Kokiri’s Emerald.'] });

  // Dodongo's Cavern
  add('d-dodongo', 'd-dod-bombbag', 'item', 'Bomb Bag (20)', "Dodongo's Cavern (2F)", 0, 0, {
    floor: '2F', era: 'Child', req: 'Deku Shield & Slingshot', itemImg: 'bomb-bag', photo: 'dodongo',
    desc: 'Unlocks carryable Bombs! Found right after defeating the first pair of Lizalfos on 2F.',
    steps: ['Climb the stair column on 1F after bombing the chain of Bomb Flowers.', 'Defeat two Lizalfos in the lava room, shoot the eye switches in the flame-pillar room, and open the big chest for the Bomb Bag.'] });
  add('d-dodongo', 'd-dod-gs', 'skulltula', 'Gold Skulltulas — Dodongo’s Cavern (5)', "Dodongo's Cavern (1F / 2F)", 0, 0, {
    floor: '1F', era: 'Child', req: 'Bombs, Boomerang & Adult Scarecrow Song', itemImg: 'skulltula-token',
    desc: 'Two in the Baby Dodongo east wing, one behind a bombable wall near the giant stairs, one in the 2F spike alcove, and one on the high Scarecrow alcove (Adult).',
    steps: ['Grab the 1F east corridor and stair-room Skulltulas on your first run.', 'Return as Adult Link with Scarecrow’s Song + Hookshot for the high alcove token.'] });
  add('d-dodongo', 'zm-hc-dodongo', 'heart', 'Heart Container — King Dodongo', "Dodongo's Cavern (1F)", 0, 0, {
    floor: '1F', era: 'Child', req: 'Bomb Bag', itemImg: 'heart-container', photo: 'dodongo-boss',
    desc: 'Defeat Infernal Dinosaur King Dodongo. Switch 2: he summons Baby Dodongos after hit #1 and his roll breaks through Hylian Shield ducking.',
    steps: ['Drop two Bombs through the giant skull’s eye sockets on 2F to open its mouth, then drop into the Boss Room.', 'Throw a Bomb into King Dodongo’s open mouth as he inhales, then slash him while stunned; run along the outer lava rim to evade his roll.'] });

  // Inside Jabu-Jabu's Belly
  add('d-jabu', 'd-jabu-boom', 'item', 'Boomerang', "Inside Jabu-Jabu's Belly (1F)", 0, 0, {
    floor: '1F', era: 'Child', req: 'Carry Princess Ruto', itemImg: 'boomerang', photo: 'jabu-1f',
    desc: 'Stuns enemies, severs parasites/tentacles, and fetches distant Gold Skulltula tokens.',
    steps: ['Carry Princess Ruto through the streamlined Switch 2 rear corridor on 1F.', 'Defeat the Stingers in the western room to spawn the Boomerang chest.'] });
  add('d-jabu', 'd-jabu-gs', 'skulltula', 'Gold Skulltulas — Jabu-Jabu (4)', "Inside Jabu-Jabu's Belly (B1 / 1F)", 0, 0, {
    floor: 'B1', era: 'Child', req: 'Boomerang', itemImg: 'skulltula-token', photo: 'jabu-b1',
    desc: 'One on the B1 rising-water vines, two on the B1 wall right below the hole room, and one on the vines before Barinade’s door.',
    steps: ['Use the Boomerang to knock down and retrieve all four tokens before leaving the dungeon.'] });
  add('d-jabu', 'zz-hc-jabu', 'heart', 'Heart Container — Barinade', "Inside Jabu-Jabu's Belly (1F)", 0, 0, {
    floor: '1F', era: 'Child', req: 'Boomerang', itemImg: 'heart-container', photo: 'jabu-boss',
    desc: 'Defeat Bio-Electric Anemone Barinade. Switch 2: after severing its ceiling stalks, wait for Barinade to finish sinking and spinning before striking.',
    steps: ['Cut all three ceiling tentacles with the Boomerang.', 'Destroy the orbiting Bari jellyfish with the Boomerang, wait out its Switch 2 ground-spin phase, then stun the core and slash!'] });

  // Forest Temple
  add('d-forest', 'd-for-bow', 'item', 'Fairy Bow', 'Forest Temple (2F)', 0, 0, {
    floor: '2F', era: 'Adult', req: 'Hookshot', itemImg: 'bow', photo: 'forest-temple',
    desc: 'Essential Adult Link weapon for eye switches, Poe portraits, and Fire/Ice/Light Arrows.',
    steps: ['Navigate the twisted corridor (watch the Switch 2 frame indicators!) and defeat the Stalfos trio in the 2F stone room to unlock the Fairy Bow chest.'] });
  add('d-forest', 'd-for-gs', 'skulltula', 'Gold Skulltulas — Forest Temple (5)', 'Forest Temple (1F / B1)', 0, 0, {
    floor: '1F', era: 'Adult', req: 'Hookshot & Fairy Bow', itemImg: 'skulltula-token',
    desc: 'Entrance tree vines, central hall wall, east courtyard island, west courtyard wall, and the B1 rotating-wall chamber.',
    steps: ['Collect the entrance vine token before opening the Switch 2 locked first door, and check both courtyards and the B1 basement.'] });
  add('d-forest', 'zk-hc-phantom', 'heart', 'Heart Container — Phantom Ganon', 'Forest Temple (B2)', 0, 0, {
    floor: 'B2', era: 'Adult', req: 'Fairy Bow & Hookshot', itemImg: 'heart-container', photo: 'forest-boss',
    desc: 'Defeat Evil Spirit from Beyond Phantom Ganon. Switch 2: you can Hookshot directly to him while he is stunned!',
    steps: ['Defeat all four Poe Sisters to activate the central elevator down to B2.', 'Phase 1: Shoot the real Phantom Ganon (bright purple portal, never turns back) with an Arrow.', 'Phase 2: Volley his energy balls back with your sword, then Hookshot in (Switch 2!) to slash him.'] });

  // Fire Temple
  add('d-fire', 'd-fire-hammer', 'item', 'Megaton Hammer', 'Fire Temple (5F)', 0, 0, {
    floor: '5F', era: 'Adult', req: 'Goron Tunic & Hookshot', itemImg: 'hammer', photo: 'fire-temple',
    desc: 'Smashes red boulders, rusted floor switches, and Volvagia’s head.',
    steps: ['Defeat the Flare Dancer on 4F, climb to 5F, step on the timer switch, and sprint carefully around the narrow rim to the Megaton Hammer chest.'] });
  add('d-fire', 'd-fire-gs', 'skulltula', 'Gold Skulltulas — Fire Temple (5)', 'Fire Temple (1F–4F)', 0, 0, {
    floor: '3F', era: 'Adult', req: 'Song of Time, Bombs, Hookshot & Scarecrow Song', itemImg: 'skulltula-token',
    desc: '1F Song of Time block room, 1F boulder-room bomb wall, 3F maze wall, and two up the 4F Scarecrow Song elevator tower.',
    steps: ['Play Song of Time in the 1F side room and bomb the cracked wall in the boulder room.', 'Summon Pierre the Scarecrow in the 3F/4F maze to reach the two high tower Skulltulas.'] });
  add('d-fire', 'dm-hc-volvagia', 'heart', 'Heart Container — Volvagia', 'Fire Temple (1F)', 0, 0, {
    floor: '1F', era: 'Adult', req: 'Megaton Hammer (Ice Arrows help in Switch 2!)', itemImg: 'heart-container', photo: 'fire-temple',
    desc: 'Defeat Subterranean Lava Dragon Volvagia. Switch 2 tip: Ice Arrows freeze Volvagia mid-air or as it emerges!',
    steps: ['Drop the 5F stone pillar down to 1F to unlock the Boss Key cell, then enter the Boss Room.', 'Whack Volvagia’s head with the Megaton Hammer when it pops out of a lava pit, then slash with your sword (or freeze it first with Ice Arrows!).'] });

  // Water Temple
  add('d-water', 'd-wat-longshot', 'item', 'Longshot', 'Water Temple (3F)', 0, 0, {
    floor: '3F', era: 'Adult', req: 'Iron Boots, Zora Tunic & Hookshot', itemImg: 'longshot', photo: 'water-temple',
    desc: 'Double-length Hookshot earned right after defeating Dark Link on 3F.',
    steps: ['Follow the streamlined Switch 2 4-key route to the 3F illusion room.', 'Defeat Dark Link (Megaton Hammer or Din’s Fire works wonders!) and claim the Longshot chest behind him.'] });
  add('d-water', 'd-wat-gs', 'skulltula', 'Gold Skulltulas — Water Temple (5)', 'Water Temple (1F–3F / B1)', 0, 0, {
    floor: 'B1', era: 'Adult', req: 'Longshot & Spin Attack', itemImg: 'skulltula-token',
    desc: '1F south grate, central tower top wall, 3F waterfall wall behind Dark Link, B1 whirlpool river, and B1 boulder-stream room.',
    steps: ['Check the central tower upper wall once water is high and sweep the B1 river room after obtaining the Longshot.'] });
  add('d-water', 'lh-hc-morpha', 'heart', 'Heart Container — Morpha', 'Water Temple (3F)', 0, 0, {
    floor: '3F', era: 'Adult', req: 'Longshot', itemImg: 'heart-container', photo: 'water-temple',
    desc: 'Defeat Giant Aquatic Amoeba Morpha. Switch 2 removes wall spikes and adds multi-tentacle slam phases.',
    steps: ['Use the Longshot to yank Morpha’s red nucleus out of its water tentacle and slash it.', 'Watch for Morpha’s new Switch 2 tentacle-line slam attacks and cross between tentacles to pull the real core.'] });

  // Shadow Temple
  add('d-shadow', 'd-sha-hover', 'item', 'Hover Boots', 'Shadow Temple (B2)', 0, 0, {
    floor: 'B2', era: 'Adult', req: 'Lenses of Truth', itemImg: 'hover-boots', photo: 'shadow-temple',
    desc: 'Lets Adult Link walk briefly across open air over chasms and wind tunnels.',
    steps: ['Pass through the illusion walls on B1/B2 using the Lenses of Truth and defeat Dead Hand for the Hover Boots chest.'] });
  add('d-shadow', 'd-sha-gs', 'skulltula', 'Gold Skulltulas — Shadow Temple (5)', 'Shadow Temple (B3 / B4)', 0, 0, {
    floor: 'B3', era: 'Adult', req: 'Longshot, Bombs & Scarecrow Song', itemImg: 'skulltula-token',
    desc: 'Invisible scythe room, falling-spike cell, giant flaming skull pot, Ghost Ship Scarecrow alcove, and the triple-skull room behind the ferry.',
    steps: ['Check behind the giant skull on B3 and summon Pierre at the Ghost Ship dock on B4.'] });
  add('d-shadow', 'gy-hc-bongo', 'heart', 'Heart Container — Bongo Bongo', 'Shadow Temple (B4)', 0, 0, {
    floor: 'B4', era: 'Adult', req: 'Lenses of Truth, Fairy Bow & Hover Boots', itemImg: 'heart-container', photo: 'shadow-ship',
    desc: 'Defeat Phantom Shadow Beast Bongo Bongo. Switch 2: hands are only vulnerable when their purple glow fades after an attack.',
    steps: ['Ride the Ghost Ship, bomb/hammer the Switch 2 near-side bird statue to form the bridge, and cross the invisible chasm.', 'Shoot both hands once their purple glow drops, reveal the eye with Lenses of Truth, shoot it, and slash!'] });

  // Spirit Temple
  add('d-spirit', 'd-spi-gauntlets', 'item', 'Silver Gauntlets (Child Side)', 'Spirit Temple (2F)', 0, 0, {
    floor: '2F', era: 'Child', req: 'Requiem of Spirit & Boomerang', itemImg: 'silver-gauntlets', photo: 'spirit-temple',
    desc: 'Lets Adult Link push massive silver blocks and lift grey boulders.',
    steps: ['Crawl through the Child left entrance on 1F, climb to 2F, defeat the Iron Knuckle, and exit to the outdoor statue hand for the Silver Gauntlets.'] });
  add('d-spirit', 'd-spi-mirror', 'item', 'Mirror Shield (Adult Side)', 'Spirit Temple (3F)', 0, 0, {
    floor: '3F', era: 'Adult', req: 'Silver Gauntlets & Longshot', itemImg: 'mirror-shield', photo: 'spirit-temple',
    desc: 'Reflects sunlight onto Sun Patterns (now mechanical & color-coded in Switch 2!) and absorbs Twinrova’s fire/ice blasts.',
    steps: ['Push the silver block on 1F as Adult Link, climb the Switch 2 mechanical split walls, defeat the 3F Iron Knuckle, and open the outdoor chest on the other hand.'] });
  add('d-spirit', 'd-spi-gs', 'skulltula', 'Gold Skulltulas — Spirit Temple (5)', 'Spirit Temple (1F–3F)', 0, 0, {
    floor: '1F', era: 'Child & Adult', req: 'Boomerang, Song of Time & Scarecrow Song', itemImg: 'skulltula-token',
    desc: 'Child fence wall, Child climbable wall, Child 2F hallway, Adult Song of Time boulder room, and Adult 3F statue-head Scarecrow ledge.',
    steps: ['Grab all three Child tokens before switching to Adult Link for the Song of Time and Scarecrow tokens.'] });
  add('d-spirit', 'dc-hc-twinrova', 'heart', 'Heart Container — Twinrova', 'Spirit Temple (4F)', 0, 0, {
    floor: '4F', era: 'Adult', req: 'Mirror Shield', itemImg: 'heart-container', photo: 'spirit-temple',
    desc: 'Defeat Sorceress Sisters Koume & Kotake. Switch 2: 3 deflections in Phase 1 with sister fake-outs, plus a new merged charge attack.',
    steps: ['Phase 1: Reflect Koume’s fire onto Kotake (and vice versa) three times.', 'Phase 2: Absorb three matching blasts (3 Fire or 3 Ice) in your Mirror Shield, fire the beam back to stun Twinrova, and slash!'] });

  // Inside Ganondorf's Castle
  add('d-ganon', 'd-gan-gauntlets', 'item', 'Golden Gauntlets (Shadow Trial)', "Inside Ganondorf's Castle (1F)", 0, 0, {
    floor: '1F', era: 'Adult', req: 'Fire Arrows / Din’s Fire & Hover Boots', itemImg: 'golden-gauntlets', photo: 'ganon-castle',
    desc: 'Ultimate strength upgrade! Required for the Double Defense Great Fairy and the Fire Trial pillar.',
    steps: ['Enter the Shadow Trial in the main hall, cross the invisible path with Lenses of Truth + Hover Boots, and open the Golden Gauntlets chest before dispelling the barrier.'] });
  add('d-ganon', 'd-gan-boss', 'dungeon', 'Ganondorf & Ganon Final Battle', "Inside Ganondorf's Castle (Tower)", 0, 0, {
    floor: 'Tower', era: 'Adult', req: 'Light Arrows & Master Sword', itemImg: 'light-arrow', photo: 'ganon-tower',
    desc: 'Ride the Switch 2 base elevator up the merged Tower, defeat Ganondorf (Longshot works when stunned!), escape with Zelda, and finish Ganon.',
    steps: ['Dispel all Six Barriers on 1F, ride the elevator up the merged Tower, and unlock Ganondorf’s Chamber with the Boss Key.', 'Volley Ganondorf’s energy orbs, hit him with a Light Arrow, and Longshot in to slash.', 'Complete the overhauled Switch 2 escape sequence with Zelda, then strike Ganon’s tail and deliver the final blow with the Master Sword.'] });

  // Bottom of the Well
  add('d-well', 'd-well-lens', 'item', 'Lenses of Truth', 'Bottom of the Well (B1)', 0, 0, {
    floor: 'B1', era: 'Child', req: "Zelda's Lullaby", itemImg: 'lens', photo: 'well-b1',
    desc: 'Reveals invisible walls, chests, Poe guides, and Bongo Bongo. Switch 2: crawlspace to Dead Hand moved behind the central fountain.',
    steps: ['Walk through the illusion wall at the entrance and play Zelda’s Lullaby at the Triforce fountain to drain the water.', 'Take the Switch 2 crawlspace behind the fountain, drop through the illusionary floor into Dead Hand’s room, defeat Dead Hand, and open the Lenses of Truth chest.'] });
  add('d-well', 'd-well-gs', 'skulltula', 'Gold Skulltulas — Bottom of the Well (3)', 'Bottom of the Well (B1)', 0, 0, {
    floor: 'B1', era: 'Child', req: 'Boomerang & Small Keys', itemImg: 'skulltula-token', photo: 'well-b2',
    desc: 'Three Gold Skulltulas inside the inner locked rooms of B1 (Like Like room and Beamos/invisible wall rooms).',
    steps: ['Collect Small Keys around the B1 outer ring (and B2 5-Crystal room) to open the inner B1 locked doors and claim all three tokens.'] });

  // Ice Cavern
  add('d-ice', 'd-ice-boots', 'item', 'Iron Boots & Serenade of Water', 'Ice Cavern (1F)', 0, 0, {
    floor: '1F', era: 'Adult', req: 'Empty Bottle (for Blue Fire)', itemImg: 'iron-boots', photo: 'ice-cavern',
    desc: 'Lets Adult Link sink to the bottom of Lake Hylia and Zora’s Fountain. Note: the old Ice Cavern Heart Piece moved to Death Mountain Crater in Switch 2!',
    steps: ['Collect the 5 Crystals in the spinning-blade room, bottle Blue Fire, melt the Red Ice doors, solve the sliding ice-block room, and defeat the White Wolfos for the Iron Boots.', 'Bottle extra Blue Fire to thaw King Zora afterward!'] });
  add('d-ice', 'd-ice-gs', 'skulltula', 'Gold Skulltulas — Ice Cavern (3)', 'Ice Cavern (1F)', 0, 0, {
    floor: '1F', era: 'Adult', req: 'Hookshot', itemImg: 'skulltula-token', photo: 'ice-gs1',
    desc: 'One in the spinning-blade room, one in the Compass room, and one high on the wall of the sliding ice-block room.',
    steps: ['Check the high walls in all three main chambers with the Hookshot before exiting.'] });

  // Gerudo Training Ground
  add('d-gtg', 'd-gtg-icearrow', 'item', 'Ice Arrows', 'Gerudo Training Ground (1F)', 0, 0, {
    floor: '1F', era: 'Adult', req: '7+ Small Keys (Bow, Hookshot, Hammer, Boots, Gauntlets, Lenses)', itemImg: 'ice-arrow', photo: 'gtg',
    desc: 'Freezes enemies solid — and in Switch 2, can freeze Volvagia’s head during the Fire Temple battle!',
    steps: ['Collect Small Keys from both the west combat wing and the east lava/underwater Crystal wing.', 'Unlock the left-side chain of locked doors in the central maze (use Lenses of Truth to spot the ceiling hole!) to claim the Ice Arrows.'] });

  D.markers = D.markers.concat(Z);
})();
