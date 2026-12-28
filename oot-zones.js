// Zone maps + per-zone pins + guides for Ocarina of Time (Switch 2).
// Zone coordinates are pixels on each 1600x1200 zone image, x from left, y from top.
(function () {
  const D = window.OOT_DATA;
  D.markers.forEach(m => { if (!m.zone) m.zone = 'hyrule'; });

  D.zones = [
    { id: 'hyrule', name: 'Hyrule Overworld', short: 'Hyrule', pill: 'Hyrule', url: D.map.url, width: D.map.width, height: D.map.height },
    { id: 'kokiri', name: 'Kokiri Forest & Lost Woods', short: 'Kokiri Forest', pill: 'Kokiri Forest', url: 'images/oot/zones/kokiri.webp', width: 1600, height: 1200,
      bounds: [1180, 680, 1680, 1120], back: [1380, 900] },
    { id: 'market', name: 'Hyrule Castle & Market', short: 'Hyrule Market', pill: 'Hyrule Market', url: 'images/oot/zones/market.webp', width: 1600, height: 1200,
      bounds: [720, 300, 1120, 680], back: [905, 470] },
    { id: 'lonlon', name: 'Lon Lon Ranch', short: 'Lon Lon Ranch', pill: 'Lon Lon Ranch', url: 'images/oot/zones/lonlon.webp', width: 1600, height: 1200,
      bounds: [680, 680, 940, 900], back: [800, 780] },
    { id: 'kakariko', name: 'Kakariko Village & Graveyard', short: 'Kakariko', pill: 'Kakariko', url: 'images/oot/zones/kakariko.webp', width: 1600, height: 1200,
      bounds: [1100, 500, 1420, 720], back: [1235, 620] },
    { id: 'deathmountain', name: 'Death Mountain & Goron City', short: 'Death Mountain', pill: 'Death Mountain', url: 'images/oot/zones/deathmountain.webp', width: 1600, height: 1200,
      bounds: [980, 120, 1360, 500], back: [1140, 320] },
    { id: 'zora', name: "Zora's River, Domain & Fountain", short: "Zora's Domain", pill: "Zora's Domain", url: 'images/oot/zones/zora.webp', width: 1600, height: 1200,
      bounds: [1440, 540, 1880, 800], back: [1640, 650] },
    { id: 'lakehylia', name: 'Lake Hylia', short: 'Lake Hylia', pill: 'Lake Hylia', url: 'images/oot/zones/lakehylia.webp', width: 1600, height: 1200,
      bounds: [560, 1020, 980, 1300], back: [760, 1150] },
    { id: 'gerudo', name: 'Gerudo Valley, Fortress & Desert', short: 'Gerudo', pill: 'Gerudo', url: 'images/oot/zones/gerudo.webp', width: 1600, height: 1200,
      bounds: [160, 250, 640, 920], back: [400, 560] }
  ];

  const Z = [];
  const add = (zone, id, cat, name, area, x, y, desc, steps) => {
    const m = { id, zone, cat, name, area, x, y, desc };
    if (steps) m.steps = steps;
    Z.push(m);
  };

  // Kokiri Forest & Lost Woods
  add('kokiri', 'zk-deku', 'dungeon', 'Inside the Deku Tree', 'Kokiri Forest', 770, 1055, "Entrance at the base of the Great Deku Tree. Queen Gohma guards the Kokiri's Emerald.", ['Talk to the Great Deku Tree.', 'Enter the mouth at its base.', 'Defeat Queen Gohma for the Kokiri\'s Emerald and a Heart Container.']);
  add('kokiri', 'zk-hc-gohma', 'heart', 'Heart Container — Queen Gohma', 'Inside the Deku Tree', 820, 1010, 'Heart Container dropped by Queen Gohma after the Deku Tree dungeon.');
  add('kokiri', 'zk-forest', 'dungeon', 'Forest Temple', 'Sacred Forest Meadow', 1180, 250, 'Adult dungeon in the Sacred Forest Meadow. Phantom Ganon guards the Forest Medallion.', ['Reach the meadow through the Lost Woods.', 'Hookshot to the temple entrance.', 'Defeat Phantom Ganon.']);
  add('kokiri', 'zk-hc-phantom', 'heart', 'Heart Container — Phantom Ganon', 'Forest Temple', 1235, 210, 'Heart Container from Phantom Ganon.');
  add('kokiri', 'zk-shop', 'shop', 'Kokiri Shop', 'Kokiri Forest', 860, 640, 'Deku Sticks, nuts, seeds and the Deku Shield.');
  add('kokiri', 'zk-sword', 'shop', 'Kokiri Sword chest', 'Kokiri Forest', 700, 700, 'Crawl through the hole in the fence to the chest with the Kokiri Sword.');
  add('kokiri', 'zk-minuet', 'warp', 'Minuet of Forest', 'Sacred Forest Meadow', 1140, 300, 'Warp song to the Sacred Forest Meadow.');
  add('kokiri', 'zk-saria', 'warp', "Saria's Song spot", 'Sacred Forest Meadow', 1220, 300, 'Saria teaches her song here.');
  add('kokiri', 'zk-gs1', 'skulltula', 'Gold Skulltula — Kokiri Forest night', 'Kokiri Forest', 600, 780, 'Appears at night on a wall or tree. Use the boomerang.');
  add('kokiri', 'zk-gs2', 'skulltula', 'Gold Skulltula — Lost Woods bean', 'Lost Woods', 1040, 560, 'Ride the grown bean sprout as an adult.');
  add('kokiri', 'zk-gs3', 'skulltula', 'Gold Skulltula — soft soil', 'Lost Woods', 500, 500, 'Plant bugs in soft soil in the Lost Woods.');
  add('kokiri', 'zk-bean1', 'grotto', 'Magic Bean Patch — Kokiri Forest', 'Kokiri Forest', 500, 820, 'Soft soil near the forest houses.');
  add('kokiri', 'zk-bean2', 'grotto', 'Magic Bean Patch — Lost Woods', 'Lost Woods', 1040, 540, 'Soft soil in the Lost Woods.');
  add('kokiri', 'zk-grotto', 'grotto', 'Secret Grotto — Lost Woods', 'Lost Woods', 430, 560, 'Hidden grotto among the Lost Woods paths.');
  add('kokiri', 'zk-mask', 'shop', 'Skull Kid — Skull Mask trade', 'Lost Woods', 560, 400, 'Sell the Skull Mask to the Skull Kid.');
  add('kokiri', 'zk-ph', 'heart', 'Piece of Heart — Lost Woods target', 'Lost Woods', 700, 480, 'Skull Kid target game reward in the Lost Woods.');

  // Market
  add('market', 'zm-ganon', 'dungeon', "Ganon's Castle", 'Hyrule Castle', 800, 250, "Final dungeon after the six medallions. Ganondorf waits in the tower.");
  add('market', 'zm-tot', 'warp', 'Temple of Time — Master Sword', 'Temple of Time', 1330, 680, 'Place the three Spiritual Stones and pull the Master Sword.');
  add('market', 'zm-prelude', 'warp', 'Prelude of Light', 'Temple of Time', 1360, 620, 'Warp song to the Temple of Time.');
  add('market', 'zm-time', 'warp', 'Song of Time spot', 'Temple of Time', 1290, 640, 'Zelda teaches the Song of Time.');
  add('market', 'zm-zelda', 'warp', "Zelda's Lullaby spot", 'Hyrule Castle courtyard', 800, 400, "Meet Princess Zelda and learn Zelda's Lullaby.");
  add('market', 'zm-fairy', 'fairy', "Great Fairy — outside Ganon's Castle", 'Hyrule Castle grounds', 430, 360, "Bomb the cracked wall. Din's Fire or a defense upgrade.");
  add('market', 'zm-fairy2', 'fairy', 'Great Fairy — near Temple of Time', 'Castle grounds', 1180, 860, 'Fountain by the castle grounds near the Temple of Time.');
  add('market', 'zm-bazaar', 'shop', 'Market Bazaar', 'Hyrule Market', 740, 660, 'Shields, nuts and arrows.');
  add('market', 'zm-mask', 'shop', 'Happy Mask Shop', 'Hyrule Market', 880, 660, 'Start of the mask trading sequence.');
  add('market', 'zm-shoot', 'shop', 'Shooting Gallery', 'Hyrule Market', 620, 700, 'Bullet bag upgrades.');
  add('market', 'zm-bombchu', 'shop', 'Bombchu Bowling', 'Hyrule Market', 640, 840, 'Prizes include bombs and a Piece of Heart.');
  add('market', 'zm-treasure', 'shop', 'Treasure Chest Game', 'Hyrule Market', 960, 850, 'Night market chest game as a child.');
  add('market', 'zm-potion', 'shop', 'Potion Shop', 'Hyrule Market', 1000, 710, 'Red, green and blue potions.');
  add('market', 'zm-ph', 'heart', 'Piece of Heart — Bombchu Bowling', 'Hyrule Market', 700, 880, 'Win the bowling prize.');
  add('market', 'zm-gs', 'skulltula', 'Gold Skulltula — Market tree', 'Hyrule Market', 800, 900, 'Night skulltula. Roll into the tree.');
  add('market', 'zm-gs2', 'skulltula', 'Gold Skulltula — castle wall', 'Hyrule Castle', 700, 340, 'Night skulltula on the castle wall.');

  // Lon Lon
  add('lonlon', 'zl-epona', 'warp', "Epona's Song — Malon", 'Lon Lon Ranch', 800, 700, "Malon teaches Epona's Song in the paddock.");
  add('lonlon', 'zl-ph', 'heart', 'Piece of Heart — ranch crate', 'Lon Lon Ranch', 560, 560, 'As a child, find the Piece of Heart in a crate by the tower.');
  add('lonlon', 'zl-gs1', 'skulltula', 'Gold Skulltula — ranch house', 'Lon Lon Ranch', 560, 500, 'Night skulltula on the house wall.');
  add('lonlon', 'zl-gs2', 'skulltula', 'Gold Skulltula — stable', 'Lon Lon Ranch', 1080, 520, 'Night skulltula on the stable.');
  add('lonlon', 'zl-gs3', 'skulltula', 'Gold Skulltula — ranch tree', 'Lon Lon Ranch', 430, 400, 'Roll into the tree at night.');
  add('lonlon', 'zl-talon', 'shop', "Talon's House", 'Lon Lon Ranch', 560, 520, 'Talon and Malon live here. Super Cucco game.');
  add('lonlon', 'zl-bean', 'grotto', 'Magic Bean / soft soil', 'Lon Lon Ranch', 470, 860, 'Soft soil by the fence.');
  add('lonlon', 'zl-grotto', 'grotto', 'Secret spot — ranch fence', 'Lon Lon Ranch', 1160, 900, 'Hidden spot by the southeast fence.');
  add('lonlon', 'zl-cucco', 'shop', 'Super Cucco game', 'Lon Lon Ranch', 1040, 500, 'Find the special cuccos for a bottle.');

  // Kakariko
  add('kakariko', 'zkak-well', 'dungeon', 'Bottom of the Well', 'Kakariko Village', 740, 790, 'Child mini-dungeon. Lens of Truth.');
  add('kakariko', 'zkak-shadow', 'dungeon', 'Shadow Temple', 'Kakariko Graveyard', 1320, 230, 'Adult dungeon. Bongo Bongo guards the Shadow Medallion.');
  add('kakariko', 'zkak-hc', 'heart', 'Heart Container — Bongo Bongo', 'Shadow Temple', 1360, 280, 'Heart Container from Bongo Bongo.');
  add('kakariko', 'zkak-nocturne', 'warp', 'Nocturne of Shadow', 'Kakariko Graveyard', 1240, 340, 'Sheik teaches the warp to the graveyard.');
  add('kakariko', 'zkak-sun', 'warp', "Sun's Song", "Royal Family's Tomb", 1140, 360, "Sun's Song is in the Royal Family's Tomb.");
  add('kakariko', 'zkak-storms', 'warp', 'Song of Storms', 'Windmill', 1080, 560, 'The windmill man teaches the Song of Storms.');
  add('kakariko', 'zkak-bazaar', 'shop', 'Kakariko Bazaar', 'Kakariko Village', 660, 640, 'Village shop.');
  add('kakariko', 'zkak-potion', 'shop', 'Potion Shop', 'Kakariko Village', 800, 700, 'Potion shop hag, part of the Biggoron trade.');
  add('kakariko', 'zkak-skull', 'shop', 'House of Skulltula', 'Kakariko Village', 520, 700, 'Turn in Gold Skulltula tokens.');
  add('kakariko', 'zkak-ph1', 'heart', 'Piece of Heart — rooftop cucco', 'Kakariko Village', 940, 640, 'Glide with the cucco from the rooftop.');
  add('kakariko', 'zkak-ph2', 'heart', "Piece of Heart — Dampe's grave", 'Kakariko Graveyard', 1100, 380, "Dampe's heart-pounding grave race.");
  add('kakariko', 'zkak-gs1', 'skulltula', 'Gold Skulltula — village house', 'Kakariko Village', 600, 860, 'Night skulltula on a house.');
  add('kakariko', 'zkak-gs2', 'skulltula', 'Gold Skulltula — graveyard wall', 'Kakariko Graveyard', 1060, 300, 'Night skulltula on the graveyard wall.');
  add('kakariko', 'zkak-bean', 'grotto', 'Magic Bean Patch — Graveyard', 'Kakariko Graveyard', 1240, 460, 'Soft soil in the graveyard.');
  add('kakariko', 'zkak-grotto', 'grotto', 'Secret Grotto — village entrance', 'Kakariko Village', 360, 760, 'Hidden grotto near the entrance.');

  // Death Mountain
  add('deathmountain', 'zd-dodongo', 'dungeon', "Dodongo's Cavern", 'Death Mountain Trail', 620, 760, "King Dodongo guards the Goron's Ruby.");
  add('deathmountain', 'zd-hc1', 'heart', 'Heart Container — King Dodongo', "Dodongo's Cavern", 680, 800, 'Heart Container from King Dodongo.');
  add('deathmountain', 'zd-fire', 'dungeon', 'Fire Temple', 'Death Mountain Crater', 980, 340, 'Volvagia guards the Fire Medallion.');
  add('deathmountain', 'zd-hc2', 'heart', 'Heart Container — Volvagia', 'Fire Temple', 1040, 300, 'Heart Container from Volvagia.');
  add('deathmountain', 'zd-bolero', 'warp', 'Bolero of Fire', 'Death Mountain Crater', 920, 250, 'Warp song to the crater.');
  add('deathmountain', 'zd-fairy1', 'fairy', 'Great Fairy — Death Mountain Trail', 'Death Mountain Trail', 500, 860, 'Bomb the cracked wall on the trail.');
  add('deathmountain', 'zd-fairy2', 'fairy', 'Great Fairy — Death Mountain Crater', 'Death Mountain Crater', 1180, 300, 'Bomb the cracked wall in the crater.');
  add('deathmountain', 'zd-shop', 'shop', 'Goron Shop', 'Goron City', 760, 560, 'Bombs and the Goron Tunic.');
  add('deathmountain', 'zd-biggoron', 'shop', 'Biggoron', 'Death Mountain summit', 1100, 220, "Biggoron sits at the summit. End of the sword trade.");
  add('deathmountain', 'zd-ph', 'heart', 'Piece of Heart — trail wall', 'Death Mountain Trail', 480, 900, 'Bomb the wall on the trail.');
  add('deathmountain', 'zd-gs1', 'skulltula', 'Gold Skulltula — trail wall', 'Death Mountain Trail', 560, 820, 'Bomb the wall or check at night.');
  add('deathmountain', 'zd-gs2', 'skulltula', 'Gold Skulltula — crater', 'Death Mountain Crater', 900, 320, 'Skulltula in the crater.');
  add('deathmountain', 'zd-bean', 'grotto', 'Magic Bean Patch — trail', 'Death Mountain Trail', 400, 980, 'Soft soil on the trail.');
  add('deathmountain', 'zd-bomb', 'shop', 'Bomb Flowers', 'Death Mountain Trail', 700, 700, 'Bomb Flowers grow along the trail.');

  // Zora
  add('zora', 'zz-jabu', 'dungeon', "Inside Jabu-Jabu's Belly", "Zora's Fountain", 1380, 300, "Barinade guards the Zora's Sapphire.", ['Bottle a fish at Lake Hylia.', 'Offer it to Lord Jabu-Jabu.', 'Defeat Barinade.']);
  add('zora', 'zz-hc', 'heart', 'Heart Container — Barinade', "Jabu-Jabu's Belly", 1320, 280, 'Heart Container from Barinade.');
  add('zora', 'zz-ice', 'dungeon', 'Ice Cavern', "Zora's Fountain", 1160, 220, 'Adult mini-dungeon with the Iron Boots and a Piece of Heart.');
  add('zora', 'zz-ph-ice', 'heart', 'Piece of Heart — Ice Cavern', 'Ice Cavern', 1200, 250, 'Piece of Heart inside the Ice Cavern.');
  add('zora', 'zz-fairy', 'fairy', "Great Fairy — Zora's Fountain", "Zora's Fountain", 1520, 460, "Bomb the wall by the fountain. Farore's Wind or a magic upgrade.");
  add('zora', 'zz-shop', 'shop', 'Zora Shop', "Zora's Domain", 1080, 780, 'Fish, Deku Nuts and the Zora Tunic.');
  add('zora', 'zz-king', 'shop', 'King Zora', "Zora's Domain", 640, 470, 'King Zora blocks the fountain until you show Zelda\'s letter. Later part of the Biggoron trade.');
  add('zora', 'zz-frogs', 'heart', "Piece of Heart — frog choir", "Zora's River", 515, 900, "Play songs for the frogs on the log.");
  add('zora', 'zz-ph2', 'heart', "Piece of Heart — river ledge", "Zora's River", 400, 820, 'Piece of Heart on a river ledge, reached with a cucco as a child.');
  add('zora', 'zz-gs1', 'skulltula', "Gold Skulltula — river ladder", "Zora's River", 360, 980, 'On the ladder / wall along the river.');
  add('zora', 'zz-gs2', 'skulltula', "Gold Skulltula — domain wall", "Zora's Domain", 700, 700, 'Night skulltula on the domain wall.');
  add('zora', 'zz-gs3', 'skulltula', "Gold Skulltula — fountain", "Zora's Fountain", 1460, 380, 'Skulltula near the fountain wall.');
  add('zora', 'zz-bean', 'grotto', "Magic Bean Patch — Zora's River", "Zora's River", 340, 940, 'Soft soil beside the river.');
  add('zora', 'zz-dive', 'shop', 'Diving game — Zora\'s Domain', "Zora's Domain", 860, 640, 'Dive for rupees. Reward is the Silver Scale.');

  // Lake Hylia
  add('lakehylia', 'zlh-water', 'dungeon', 'Water Temple', 'Lake Hylia', 800, 690, 'Morpha guards the Water Medallion.');
  add('lakehylia', 'zlh-hc', 'heart', 'Heart Container — Morpha', 'Water Temple', 850, 660, 'Heart Container from Morpha.');
  add('lakehylia', 'zlh-serenade', 'warp', 'Serenade of Water', 'Lake Hylia', 700, 760, 'Warp song to Lake Hylia.');
  add('lakehylia', 'zlh-fish', 'shop', 'Fishing Pond', 'Lake Hylia', 360, 520, 'Catch the big fish for the Golden Scale.');
  add('lakehylia', 'zlh-lab', 'shop', 'Lakeside Laboratory', 'Lake Hylia', 1240, 860, 'Diving game and the eyeball frog trade.');
  add('lakehylia', 'zlh-ph1', 'heart', 'Piece of Heart — fishing pond', 'Fishing Pond', 320, 560, 'Fishing pond prize.');
  add('lakehylia', 'zlh-ph2', 'heart', 'Piece of Heart — lab dive', 'Lakeside Laboratory', 1280, 900, 'Diving game Piece of Heart as a child.');
  add('lakehylia', 'zlh-gs1', 'skulltula', 'Gold Skulltula — lake tree', 'Lake Hylia', 250, 760, 'Hookshot the tree as an adult.');
  add('lakehylia', 'zlh-gs2', 'skulltula', 'Gold Skulltula — lab wall', 'Lake Hylia', 1360, 820, 'Night skulltula on the laboratory wall.');
  add('lakehylia', 'zlh-bean', 'grotto', 'Magic Bean Patch — Lake Hylia', 'Lake Hylia', 430, 900, 'Soft soil by the lakeside.');
  add('lakehylia', 'zlh-grotto', 'grotto', 'Secret Grotto — lakeside', 'Lake Hylia', 1280, 560, 'Hidden grotto near the bridge.');
  add('lakehylia', 'zlh-scare', 'shop', 'Scarecrow — Pierre & Bonooru', 'Lake Hylia', 560, 900, 'Play a song for the scarecrow; later Hookshot to Pierre.');

  // Gerudo
  add('gerudo', 'zg-spirit', 'dungeon', 'Spirit Temple', 'Desert Colossus', 365, 400, 'Twinrova guards the Spirit Medallion. Visited as child and adult.');
  add('gerudo', 'zg-hc', 'heart', 'Heart Container — Twinrova', 'Spirit Temple', 420, 360, 'Heart Container from Twinrova.');
  add('gerudo', 'zg-gtg', 'dungeon', 'Gerudo Training Ground', "Gerudo's Fortress", 1240, 620, 'Optional adult course. Ice Arrows.');
  add('gerudo', 'zg-fairy', 'fairy', 'Great Fairy — Desert Colossus', 'Desert Colossus', 500, 300, "Nayru's Love or an upgrade.");
  add('gerudo', 'zg-requiem', 'warp', 'Requiem of Spirit', 'Desert Colossus', 365, 450, 'Warp song to the Desert Colossus.');
  add('gerudo', 'zg-horse', 'shop', 'Horseback Archery', "Gerudo's Fortress", 1120, 560, 'Archery range. Bigger quiver prizes.');
  add('gerudo', 'zg-ph1', 'heart', 'Piece of Heart — valley crate', 'Gerudo Valley', 860, 900, 'Throw the crate into the river.');
  add('gerudo', 'zg-ph2', 'heart', "Piece of Heart — fortress roof", "Gerudo's Fortress", 1180, 480, 'Hookshot to the rooftop as an adult.');
  add('gerudo', 'zg-gs1', 'skulltula', 'Gold Skulltula — valley cliff', 'Gerudo Valley', 760, 780, 'Behind the waterfall / cliff.');
  add('gerudo', 'zg-gs2', 'skulltula', "Gold Skulltula — fortress wall", "Gerudo's Fortress", 1040, 560, 'Night skulltula on the fortress.');
  add('gerudo', 'zg-bean', 'grotto', 'Magic Bean Patch — Gerudo Valley', 'Gerudo Valley', 860, 940, 'Soft soil in the valley.');
  add('gerudo', 'zg-grotto', 'grotto', 'Secret Grotto — valley', 'Gerudo Valley', 620, 980, 'Hidden grotto.');
  add('gerudo', 'zg-carpenter', 'shop', 'Carpenter boss', 'Gerudo Valley', 980, 860, "Biggoron trade: Poacher's Saw for the Broken Goron's Sword.");

  D.markers = D.markers.concat(Z);

  const step = (text, ids) => ({ text, ids: ids || [] });
  D.guideGroups = [
    {
      id: 'hearts', title: 'Heart Containers & Pieces of Heart', color: '#ef4444',
      guides: [
        { id: 'g-hc', title: 'Boss Heart Containers', color: '#ef4444', steps: [
          step('Queen Gohma — Inside the Deku Tree.', ['zk-hc-gohma', 'dg-deku']),
          step('King Dodongo — Dodongo\'s Cavern.', ['zd-hc1', 'dg-dodongo']),
          step('Barinade — Inside Jabu-Jabu\'s Belly.', ['zz-hc', 'dg-jabu']),
          step('Phantom Ganon — Forest Temple.', ['zk-hc-phantom', 'dg-forest']),
          step('Volvagia — Fire Temple.', ['zd-hc2', 'dg-fire']),
          step('Morpha — Water Temple.', ['zlh-hc', 'dg-water']),
          step('Bongo Bongo — Shadow Temple.', ['zkak-hc', 'dg-shadow']),
          step('Twinrova — Spirit Temple.', ['zg-hc', 'dg-spirit'])
        ]},
        { id: 'g-ph', title: 'Key overworld Pieces of Heart', color: '#fb7185', steps: [
          step('Lon Lon Ranch crate, as a child.', ['zl-ph', 'ph-llr']),
          step('Bombchu Bowling prize in the Market.', ['zm-ph', 'ph-market']),
          step('Kakariko rooftop cucco flight.', ['zkak-ph1', 'ph-kak']),
          step("Dampe's graveyard race.", ['zkak-ph2', 'ph-grave']),
          step("Frog choir on Zora's River.", ['zz-frogs', 'ph-zr']),
          step('Lake Hylia fishing / lab dive.', ['zlh-ph1', 'zlh-ph2', 'ph-lh']),
          step('Gerudo Valley crate.', ['zg-ph1', 'ph-gv']),
          step("Gerudo's Fortress rooftop.", ['zg-ph2', 'ph-gf']),
          step('Death Mountain Trail bomb wall.', ['zd-ph', 'ph-dmt']),
          step('Hyrule Field grotto chest.', ['ph-field'])
        ]}
      ]
    },
    {
      id: 'items', title: 'Items & Gear', color: '#38bdf8',
      guides: [
        { id: 'g-items', title: 'Items & Gear', color: '#38bdf8', steps: [
          step('Ocarina of Time — Zelda throws it into the moat as she flees the castle.', ['zm-zelda', 'wp-zelda']),
          step('Hookshot — Dampé\'s grave race prize in the Kakariko Graveyard.', ['zkak-ph2']),
          step('Longshot — Water Temple.', ['zlh-water', 'dg-water']),
          step('Fairy Bow — Forest Temple.', ['zk-forest', 'dg-forest']),
          step('Megaton Hammer — Fire Temple.', ['zd-fire', 'dg-fire']),
          step('Mirror Shield — Spirit Temple.', ['zg-spirit', 'dg-spirit']),
          step('Lens of Truth — Bottom of the Well.', ['zkak-well', 'dg-well']),
          step('Goron Tunic — Goron Shop.', ['zd-shop', 'sh-goron']),
          step('Zora Tunic — Zora Shop.', ['zz-shop', 'sh-zora']),
          step('Iron Boots — Ice Cavern.', ['zz-ice', 'dg-ice']),
          step('Hover Boots — Shadow Temple.', ['zkak-shadow', 'dg-shadow']),
          step('Silver Gauntlets — Spirit Temple as a child.', ['zg-spirit']),
          step('Golden Gauntlets — Ganon\'s Castle.', ['zm-ganon', 'dg-ganon']),
          step('Bottles — Lon Lon Ranch cucco game, and other rewards.', ['zl-cucco']),
          step("Epona — learn Epona's Song and win the race against Ingo.", ['zl-epona', 'wp-epona'])
        ]}
      ]
    },
    {
      id: 'weapons', title: 'Weapons & Upgrades', color: '#e0b84c',
      guides: [
        { id: 'g-weapons', title: 'Weapons & Upgrades', color: '#e0b84c', steps: [
          step('Kokiri Sword — chest in the Kokiri Forest maze.', ['zk-sword']),
          step('Master Sword — Temple of Time, after the three Spiritual Stones.', ['zm-tot', 'wp-prelude']),
          step('Fairy Slingshot — Inside the Deku Tree.', ['zk-deku', 'dg-deku']),
          step('Bomb Bag — Dodongo\'s Cavern.', ['zd-dodongo', 'dg-dodongo']),
          step('Biggest Quiver — horseback archery and shooting gallery upgrades.', ['zg-horse', 'zm-shoot']),
          step('Fire Arrows — Lake Hylia, shot at the rising sun.', ['zlh-serenade']),
          step('Ice Arrows — Gerudo Training Ground.', ['zg-gtg', 'dg-gtg']),
          step('Light Arrows — from Zelda before Ganon\'s Castle.', ['zm-ganon'])
        ]},
        { id: 'g-biggoron', title: "Biggoron's Sword trading chain", color: '#f59e0b', steps: [
          step('Pocket Egg — cucco lady in Kakariko Village, adult daytime.', ['zkak-bazaar', 'sh-kak-bazaar']),
          step('Pocket Cucco hatches overnight. Wake Talon, then show the cucco to the sick man in Kakariko for Cojiro.', ['zl-talon', 'zkak-bazaar']),
          step('Cojiro — give it to the running man in the Lost Woods for the Odd Mushroom.', ['zk-mask', 'gr-lw']),
          step('Odd Mushroom — potion shop in Kakariko for the Odd Poultice.', ['zkak-potion']),
          step("Odd Poultice — Kokiri girl in the Lost Woods for the Poacher's Saw.", ['zk-bean2']),
          step("Poacher's Saw — carpenter boss in Gerudo Valley for the Broken Goron's Sword.", ['zg-carpenter', 'ph-gv']),
          step("Broken Goron's Sword — Biggoron for the Prescription.", ['zd-biggoron']),
          step('Prescription — King Zora for the Eyeball Frog.', ['zz-king', 'sh-zora']),
          step('Eyeball Frog — Lakeside Laboratory, quickly, for the Eye Drops.', ['zlh-lab', 'sh-lab']),
          step("Eye Drops — back to Biggoron for the Claim Check, then claim Biggoron's Sword.", ['zd-biggoron'])
        ]}
      ]
    },
    {
      id: 'quest', title: 'Main Quest Walkthrough', color: '#34d399',
      guides: [
        { id: 'guide-stones', title: 'Child Link: Spiritual Stones', color: '#34d399', steps: [
          step("Kokiri's Emerald — finish Inside the Deku Tree and defeat Queen Gohma.", ['zk-deku', 'dg-deku']),
          step("Cross Hyrule Field and meet Princess Zelda. Learn Zelda's Lullaby.", ['zm-zelda', 'wp-zelda']),
          step("Goron's Ruby — Goron Bracelet, Dodongo's Cavern, King Dodongo.", ['zd-dodongo', 'dg-dodongo']),
          step("Zora's Sapphire — bottled fish for Jabu-Jabu, defeat Barinade.", ['zz-jabu', 'dg-jabu']),
          step('Take the three stones to the Temple of Time and pull the Master Sword.', ['zm-tot', 'wp-prelude'])
        ]},
        { id: 'guide-medallions', title: 'Adult Link: Six Medallions', color: '#d4a72c', steps: [
          step('Forest Medallion — Forest Temple.', ['zk-forest', 'dg-forest']),
          step('Fire Medallion — Fire Temple.', ['zd-fire', 'dg-fire']),
          step('Water Medallion — Water Temple.', ['zlh-water', 'dg-water']),
          step('Shadow Medallion — Shadow Temple.', ['zkak-shadow', 'dg-shadow']),
          step('Spirit Medallion — Spirit Temple.', ['zg-spirit', 'dg-spirit']),
          step("Light Medallion — from Rauru, then Ganon's Castle.", ['zm-ganon', 'dg-ganon'])
        ]},
        { id: 'g-ganon', title: "Ganon's Castle", color: '#a78bfa', steps: [
          step('Collect all six medallions.', ['zm-ganon']),
          step('Cross the rainbow bridge to the castle.', ['zm-ganon', 'dg-ganon']),
          step('Break the barriers with the Light Arrows.', ['zm-ganon']),
          step('Defeat Ganondorf, then Ganon.', ['zm-ganon'])
        ]}
      ]
    },
    {
      id: 'masks', title: 'Mask Trading Sequence', color: '#f472b6',
      guides: [
        { id: 'guide-masks', title: 'Happy Mask Shop Trading Sequence', color: '#f472b6', steps: [
          step('Borrow the Keaton Mask from the Happy Mask Shop and sell it to the guard in Kakariko.', ['zm-mask', 'zkak-bazaar']),
          step('Skull Mask — sell it to the Skull Kid in the Lost Woods.', ['zk-mask']),
          step('Spooky Mask — sell it to the graveyard kid in Kakariko.', ['zkak-ph2']),
          step('Bunny Hood — sell it to the running man in Hyrule Field.', ['ph-field']),
          step('Mask of Truth — borrow it and show it to the Gossip Stones.', ['zm-mask', 'sh-mask'])
        ]}
      ]
    }
  ];
})();
