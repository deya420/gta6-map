// Legend of Zelda: Ocarina of Time (Switch 2) — fresh Zelda-only data.
// Coordinates are pixels on images/oot/hyrule-oot-switch2.webp (1980 x 1440), x from left, y from top.
window.OOT_DATA = {
  map: { url: 'images/oot/hyrule-oot-switch2.webp', width: 1980, height: 1440 },
  categories: [
    { id: 'dungeon', label: 'Dungeons & Temples', short: 'Dungeons', color: '#d4a72c', icon: 'temple', defaultOn: true },
    { id: 'fairy', label: 'Great Fairy Fountains', short: 'Fairies', color: '#f472b6', icon: 'fairy', defaultOn: true },
    { id: 'skulltula', label: 'Gold Skulltula Hotspots', short: 'Skulltulas', color: '#e0b000', icon: 'skulltula', defaultOn: true },
    { id: 'heart', label: 'Pieces of Heart', short: 'Hearts', color: '#ef4444', icon: 'heartpiece', defaultOn: true },
    { id: 'warp', label: 'Warp Songs & Ocarina Spots', short: 'Warps', color: '#3b82f6', icon: 'ocarina', defaultOn: true },
    { id: 'shop', label: 'Shops, Minigames & Fishing Pond', short: 'Shops', color: '#10b981', icon: 'shop', defaultOn: true },
    { id: 'grotto', label: 'Magic Bean Patches & Secret Grottos', short: 'Grottos', color: '#84cc16', icon: 'bean', defaultOn: false }
  ],
  regions: [
    { name: 'Hyrule Field', x: 1000, y: 880, tier: 1, kind: 'region' },
    { name: 'Kokiri Forest', x: 1335, y: 905, tier: 2, kind: 'town' },
    { name: 'Lost Woods', x: 1370, y: 835, tier: 2, kind: 'town' },
    { name: 'Sacred Forest Meadow', x: 1535, y: 760, tier: 3, kind: 'district' },
    { name: 'Hyrule Castle & Market', x: 905, y: 455, tier: 2, kind: 'city' },
    { name: 'Temple of Time', x: 918, y: 525, tier: 3, kind: 'district' },
    { name: 'Lon Lon Ranch', x: 790, y: 775, tier: 2, kind: 'town' },
    { name: 'Kakariko Village', x: 1235, y: 628, tier: 2, kind: 'town' },
    { name: 'Death Mountain Trail', x: 1125, y: 420, tier: 2, kind: 'town' },
    { name: 'Goron City', x: 1165, y: 300, tier: 3, kind: 'district' },
    { name: 'Death Mountain Crater', x: 1162, y: 205, tier: 2, kind: 'town' },
    { name: "Zora's River", x: 1500, y: 688, tier: 2, kind: 'town' },
    { name: "Zora's Domain", x: 1640, y: 628, tier: 2, kind: 'town' },
    { name: "Zora's Fountain", x: 1748, y: 690, tier: 3, kind: 'district' },
    { name: 'Lake Hylia', x: 760, y: 1150, tier: 1, kind: 'region' },
    { name: 'Gerudo Valley', x: 470, y: 770, tier: 2, kind: 'town' },
    { name: "Gerudo's Fortress", x: 345, y: 560, tier: 2, kind: 'town' },
    { name: 'Haunted Wasteland', x: 285, y: 470, tier: 2, kind: 'town' },
    { name: 'Desert Colossus', x: 325, y: 362, tier: 2, kind: 'town' }
  ],
  markers: [
    // Dungeons & Temples
    { id: 'dg-deku', cat: 'dungeon', name: 'Inside the Deku Tree', area: 'Kokiri Forest', x: 1352, y: 1022, desc: "Child Link's first dungeon. Queen Gohma guards the Kokiri's Emerald.", steps: ['Talk to the Great Deku Tree in Kokiri Forest.', 'Enter through the mouth at the base of the tree.', 'Climb and solve the rooms to reach the basement.', 'Defeat Queen Gohma to earn the Kokiri\'s Emerald.'] },
    { id: 'dg-dodongo', cat: 'dungeon', name: "Dodongo's Cavern", area: 'Death Mountain Trail', x: 1168, y: 292, desc: "Goron dungeon inside Death Mountain. King Dodongo guards the Goron's Ruby.", steps: ['Get the Goron Bracelet from Darunia in Goron City.', 'Blow up the boulder blocking the cavern on Death Mountain Trail with a Bomb Flower.', "Clear the cavern and defeat King Dodongo for the Goron's Ruby."] },
    { id: 'dg-jabu', cat: 'dungeon', name: "Inside Jabu-Jabu's Belly", area: "Zora's Fountain", x: 1752, y: 688, desc: "Dungeon inside Lord Jabu-Jabu. Barinade guards the Zora's Sapphire.", steps: ['Catch a fish in a bottle at Lake Hylia.', "Offer the fish to Lord Jabu-Jabu in Zora's Fountain.", "Rescue Princess Ruto and defeat Barinade for the Zora's Sapphire."] },
    { id: 'dg-forest', cat: 'dungeon', name: 'Forest Temple', area: 'Sacred Forest Meadow', x: 1378, y: 706, desc: 'Adult dungeon. Phantom Ganon guards the Forest Medallion.', steps: ['As adult Link, go through the Lost Woods to the Sacred Forest Meadow.', 'Use the Hookshot to reach the temple entrance.', 'Defeat the Poe sisters and Phantom Ganon for the Forest Medallion.'] },
    { id: 'dg-fire', cat: 'dungeon', name: 'Fire Temple', area: 'Death Mountain Crater', x: 1160, y: 262, desc: 'Adult dungeon. Volvagia guards the Fire Medallion.', steps: ['Get the Goron Tunic from the Goron Shop.', 'Jump into the crater and enter the Fire Temple.', 'Free the trapped Gorons and defeat Volvagia for the Fire Medallion.'] },
    { id: 'dg-water', cat: 'dungeon', name: 'Water Temple', area: 'Lake Hylia', x: 792, y: 1188, desc: 'Adult dungeon under Lake Hylia. Morpha guards the Water Medallion.', steps: ['Get the Iron Boots and Zora Tunic.', 'Play the song taught by Sheik to drain Lake Hylia (or dive to the temple).', 'Raise and lower the water levels to progress.', 'Defeat Morpha for the Water Medallion.'] },
    { id: 'dg-shadow', cat: 'dungeon', name: 'Shadow Temple', area: 'Kakariko Graveyard', x: 1300, y: 585, desc: 'Adult dungeon beyond the graveyard. Bongo Bongo guards the Shadow Medallion.', steps: ['Learn the Nocturne of Shadow from Sheik in the Kakariko Graveyard.', 'Use the Hover Boots or the song route to reach the temple entrance.', 'Defeat Bongo Bongo for the Shadow Medallion.'] },
    { id: 'dg-spirit', cat: 'dungeon', name: 'Spirit Temple', area: 'Desert Colossus', x: 326, y: 352, desc: 'Dungeon visited as both child and adult. Twinrova guards the Spirit Medallion.', steps: ['Cross the Haunted Wasteland to the Desert Colossus.', 'As a child, enter the right side and get the Silver Gauntlets.', 'Return as an adult, use the Silver Gauntlets, and clear the left side.', 'Defeat Twinrova for the Spirit Medallion.'] },
    { id: 'dg-ganon', cat: 'dungeon', name: "Ganon's Castle", area: 'Hyrule Castle', x: 878, y: 355, desc: "Final dungeon. Climb Ganon's Tower to face Ganondorf and Ganon.", steps: ['Collect all six medallions and meet the sages.', 'Cross the rainbow bridge to the castle.', 'Break the barriers with the Light Arrows.', 'Defeat Ganondorf, then Ganon.'] },
    { id: 'dg-well', cat: 'dungeon', name: 'Bottom of the Well', area: 'Kakariko Village', x: 1252, y: 640, desc: 'Child mini-dungeon under the well. Holds the Lens of Truth.', steps: ['As a child, play the Song of Storms for the man in the windmill.', 'The well drains; drop into the Bottom of the Well.', 'Use the Lens of Truth path to find the Lens of Truth.'] },
    { id: 'dg-ice', cat: 'dungeon', name: 'Ice Cavern', area: "Zora's Fountain", x: 1722, y: 672, desc: 'Adult mini-dungeon. Holds the Iron Boots and a Piece of Heart.', steps: ["Enter the frozen Zora's Fountain as an adult.", 'Push the ice blocks and collect the blue fire.', 'Melt the red ice to reach the Iron Boots.'] },
    { id: 'dg-gtg', cat: 'dungeon', name: 'Gerudo Training Ground', area: "Gerudo's Fortress", x: 352, y: 540, desc: 'Optional adult challenge course. Holds the Ice Arrows.', steps: ["Become a Gerudo member by rescuing the carpenters at Gerudo's Fortress.", 'Pay to enter the Gerudo Training Ground.', 'Clear the timed rooms to reach the Ice Arrows.'] },

    // Great Fairy Fountains
    { id: 'gf-dmt', cat: 'fairy', name: 'Great Fairy — Death Mountain Trail', area: 'Death Mountain Trail', x: 1112, y: 392, desc: 'Bomb the cracked wall on the trail. Rewards magic power or a spin attack upgrade.' },
    { id: 'gf-crater', cat: 'fairy', name: 'Great Fairy — Death Mountain Crater', area: 'Death Mountain Crater', x: 1198, y: 232, desc: 'Bomb the cracked wall in the crater. Upgrades magic.' },
    { id: 'gf-castle', cat: 'fairy', name: "Great Fairy — Outside Ganon's Castle", area: 'Hyrule Castle', x: 790, y: 420, desc: "Bomb the cracked wall outside the castle. Gives Din's Fire (child) or Nayru's Love / defense upgrade (adult)." },
    { id: 'gf-zora', cat: 'fairy', name: "Great Fairy — Zora's Fountain", area: "Zora's Fountain", x: 1700, y: 640, desc: "Bomb the wall by the fountain. Gives Farore's Wind (child) or a magic upgrade (adult)." },
    { id: 'gf-colossus', cat: 'fairy', name: 'Great Fairy — Desert Colossus', area: 'Desert Colossus', x: 352, y: 382, desc: 'Bomb the cracked wall near the colossus. Gives Nayru\'s Love (child) or an upgrade (adult).' },
    { id: 'gf-tot', cat: 'fairy', name: 'Great Fairy — near the Temple of Time', area: 'Hyrule Castle grounds', x: 952, y: 498, desc: 'Fountain tucked by the castle grounds near the Temple of Time. Bomb the cracked wall.' },

    // Gold Skulltula hotspots (overworld)
    { id: 'gs-kf', cat: 'skulltula', name: 'Gold Skulltula — Kokiri Forest', area: 'Kokiri Forest', x: 1300, y: 930, desc: 'Night-time Gold Skulltula on the soft soil / wall in Kokiri Forest. Use the Boomerang.' },
    { id: 'gs-lw', cat: 'skulltula', name: 'Gold Skulltula — Lost Woods', area: 'Lost Woods', x: 1405, y: 845, desc: 'Skulltula in the Lost Woods. Plant a Magic Bean as a child and ride the sprout as an adult, or check the soft soil.' },
    { id: 'gs-llr', cat: 'skulltula', name: 'Gold Skulltula — Lon Lon Ranch', area: 'Lon Lon Ranch', x: 812, y: 792, desc: 'Night Skulltula on the ranch buildings / tree. Use the Boomerang.' },
    { id: 'gs-hf', cat: 'skulltula', name: 'Gold Skulltula — Hyrule Field grotto', area: 'Hyrule Field', x: 930, y: 930, desc: 'Bomb a cracked spot in Hyrule Field to open a grotto with Gold Skulltulas and a cow.' },
    { id: 'gs-market', cat: 'skulltula', name: 'Gold Skulltula — Hyrule Castle / Market', area: 'Hyrule Castle & Market', x: 835, y: 545, desc: 'Night Skulltula on the castle / market walls. Roll into the tree or use the Boomerang.' },
    { id: 'gs-kak', cat: 'skulltula', name: 'Gold Skulltula — Kakariko Village', area: 'Kakariko Village', x: 1218, y: 612, desc: 'Night Skulltulas on houses and the tree in Kakariko. The House of Skulltula is in the village.' },
    { id: 'gs-grave', cat: 'skulltula', name: 'Gold Skulltula — Graveyard', area: 'Kakariko Graveyard', x: 1290, y: 600, desc: 'Night Skulltula on the graveyard wall. Pull graves for extra spots.' },
    { id: 'gs-dmt', cat: 'skulltula', name: 'Gold Skulltula — Death Mountain Trail', area: 'Death Mountain Trail', x: 1140, y: 372, desc: 'Bomb the wall on the trail to reveal a Skulltula, or check at night.' },
    { id: 'gs-zr', cat: 'skulltula', name: "Gold Skulltula — Zora's River", area: "Zora's River", x: 1520, y: 700, desc: "Skulltula on the ladder / wall along Zora's River. Use the Boomerang or Hookshot." },
    { id: 'gs-lh', cat: 'skulltula', name: 'Gold Skulltula — Lake Hylia', area: 'Lake Hylia', x: 720, y: 1120, desc: 'Skulltula on the tree / wall by the lake. Hookshot as an adult.' },
    { id: 'gs-gv', cat: 'skulltula', name: 'Gold Skulltula — Gerudo Valley', area: 'Gerudo Valley', x: 500, y: 800, desc: 'Skulltula behind the waterfall / on the cliff in Gerudo Valley.' },
    { id: 'gs-gf', cat: 'skulltula', name: "Gold Skulltula — Gerudo's Fortress", area: "Gerudo's Fortress", x: 330, y: 575, desc: "Skulltula on the fortress wall at night." },

    // Pieces of Heart (key overworld)
    { id: 'ph-llr', cat: 'heart', name: 'Piece of Heart — Lon Lon Ranch crate', area: 'Lon Lon Ranch', x: 770, y: 760, desc: 'As a child, find the Piece of Heart in a crate / tower at Lon Lon Ranch.' },
    { id: 'ph-market', cat: 'heart', name: 'Piece of Heart — Hyrule Market', area: 'Hyrule Castle & Market', x: 955, y: 575, desc: 'Market Piece of Heart (dog / crate area depending on time of day).' },
    { id: 'ph-kak', cat: 'heart', name: 'Piece of Heart — Kakariko rooftop', area: 'Kakariko Village', x: 1246, y: 604, desc: 'Rooster / cucco flight from the rooftop in Kakariko Village leads to a Piece of Heart.' },
    { id: 'ph-grave', cat: 'heart', name: 'Piece of Heart — Graveyard grave', area: 'Kakariko Graveyard', x: 1312, y: 592, desc: "Pull the grave and defeat the Redead / Dampe's race reward." },
    { id: 'ph-zr', cat: 'heart', name: "Piece of Heart — Zora's River frogs", area: "Zora's River", x: 1480, y: 676, desc: "Play songs for the frogs on the log in Zora's River to earn Pieces of Heart." },
    { id: 'ph-lh', cat: 'heart', name: 'Piece of Heart — Lake Hylia', area: 'Lake Hylia', x: 700, y: 1170, desc: 'Lake Hylia Piece of Heart (fishing / scarecrow / lab area).' },
    { id: 'ph-gv', cat: 'heart', name: 'Piece of Heart — Gerudo Valley crate', area: 'Gerudo Valley', x: 520, y: 760, desc: 'Throw the crate in the river / chicken flight near the valley.' },
    { id: 'ph-gf', cat: 'heart', name: "Piece of Heart — Gerudo's Fortress roof", area: "Gerudo's Fortress", x: 362, y: 552, desc: "On the fortress rooftop, reached with the Hookshot as an adult." },
    { id: 'ph-dmt', cat: 'heart', name: 'Piece of Heart — Death Mountain Trail', area: 'Death Mountain Trail', x: 1100, y: 440, desc: 'Bomb the wall on the trail to reach a Piece of Heart.' },
    { id: 'ph-field', cat: 'heart', name: 'Piece of Heart — Hyrule Field grotto', area: 'Hyrule Field', x: 1060, y: 820, desc: 'Bomb a cracked patch in Hyrule Field and open the chest in the grotto.' },

    // Warp songs & ocarina spots
    { id: 'wp-prelude', cat: 'warp', name: 'Prelude of Light', area: 'Temple of Time', x: 918, y: 512, desc: 'Warp song to the Temple of Time, taught by Sheik.' },
    { id: 'wp-minuet', cat: 'warp', name: 'Minuet of Forest', area: 'Sacred Forest Meadow', x: 1362, y: 724, desc: 'Warp song to the Sacred Forest Meadow, taught by Sheik.' },
    { id: 'wp-bolero', cat: 'warp', name: 'Bolero of Fire', area: 'Death Mountain Crater', x: 1150, y: 240, desc: 'Warp song to the Death Mountain Crater, taught by Sheik.' },
    { id: 'wp-serenade', cat: 'warp', name: 'Serenade of Water', area: 'Lake Hylia', x: 770, y: 1162, desc: 'Warp song to Lake Hylia, taught by Sheik.' },
    { id: 'wp-nocturne', cat: 'warp', name: 'Nocturne of Shadow', area: 'Kakariko Graveyard', x: 1305, y: 578, desc: 'Warp song to the graveyard, taught by Sheik.' },
    { id: 'wp-requiem', cat: 'warp', name: 'Requiem of Spirit', area: 'Desert Colossus', x: 340, y: 372, desc: 'Warp song to the Desert Colossus, taught by Sheik.' },
    { id: 'wp-saria', cat: 'warp', name: "Saria's Song spot", area: 'Sacred Forest Meadow', x: 1395, y: 722, desc: "Saria teaches her song in the Sacred Forest Meadow." },
    { id: 'wp-zelda', cat: 'warp', name: "Zelda's Lullaby spot", area: 'Hyrule Castle', x: 905, y: 405, desc: "Impa teaches Zelda's Lullaby after you meet Princess Zelda in the castle courtyard." },
    { id: 'wp-epona', cat: 'warp', name: "Epona's Song spot", area: 'Lon Lon Ranch', x: 800, y: 758, desc: "Malon teaches Epona's Song at Lon Lon Ranch." },
    { id: 'wp-sun', cat: 'warp', name: "Sun's Song spot", area: 'Kakariko Graveyard', x: 1280, y: 590, desc: "The Sun's Song is found in the Royal Family's Tomb in the graveyard." },
    { id: 'wp-storms', cat: 'warp', name: 'Song of Storms spot', area: 'Kakariko Village', x: 1228, y: 636, desc: 'Learn the Song of Storms from the man in the windmill / guru in the hut.' },
    { id: 'wp-time', cat: 'warp', name: 'Song of Time spot', area: 'Temple of Time', x: 905, y: 535, desc: 'Zelda teaches the Song of Time when she flees the castle.' },

    // Shops, minigames & fishing
    { id: 'sh-kokiri', cat: 'shop', name: 'Kokiri Shop', area: 'Kokiri Forest', x: 1318, y: 912, desc: 'Sells Deku Sticks, Deku Nuts, Deku Seeds and the Deku Shield.' },
    { id: 'sh-market', cat: 'shop', name: 'Market Bazaar & Shops', area: 'Hyrule Castle & Market', x: 900, y: 555, desc: 'Market shops: bazaar, potion shop, bombchu shop and more.' },
    { id: 'sh-mask', cat: 'shop', name: 'Happy Mask Shop', area: 'Hyrule Castle & Market', x: 970, y: 545, desc: 'Start of the Happy Mask trading sequence.' },
    { id: 'sh-shoot', cat: 'shop', name: 'Shooting Gallery', area: 'Hyrule Castle & Market', x: 850, y: 585, desc: 'Shooting gallery minigame. Rewards the Bullet Bag upgrades.' },
    { id: 'sh-bombchu', cat: 'shop', name: 'Bombchu Bowling', area: 'Hyrule Castle & Market', x: 805, y: 575, desc: 'Bombchu Bowling alley. Prizes include bombs and a Piece of Heart.' },
    { id: 'sh-treasure', cat: 'shop', name: 'Treasure Chest Game', area: 'Hyrule Castle & Market', x: 930, y: 600, desc: 'Night market chest game (child).' },
    { id: 'sh-kak-bazaar', cat: 'shop', name: 'Kakariko Bazaar & Potion Shop', area: 'Kakariko Village', x: 1238, y: 622, desc: 'Kakariko shops, including the potion shop.' },
    { id: 'sh-skullhouse', cat: 'shop', name: 'House of Skulltula', area: 'Kakariko Village', x: 1208, y: 630, desc: 'Turn in Gold Skulltula tokens for rewards.' },
    { id: 'sh-goron', cat: 'shop', name: 'Goron Shop', area: 'Goron City', x: 1172, y: 312, desc: 'Sells bombs and the Goron Tunic.' },
    { id: 'sh-zora', cat: 'shop', name: 'Zora Shop', area: "Zora's Domain", x: 1648, y: 640, desc: 'Sells fish, Deku Nuts and the Zora Tunic.' },
    { id: 'sh-fish', cat: 'shop', name: 'Fishing Pond', area: 'Lake Hylia', x: 742, y: 1132, desc: 'Fishing Pond minigame. Catch the big fish for the Golden Scale.' },
    { id: 'sh-lab', cat: 'shop', name: 'Lake Hylia Laboratory', area: 'Lake Hylia', x: 800, y: 1192, desc: 'Diving game and the scientist who trades for the eyeball frog.' },
    { id: 'sh-horse', cat: 'shop', name: 'Horseback Archery', area: 'Gerudo Fortress', x: 372, y: 566, desc: 'Gerudo horseback archery range.' },
    { id: 'sh-bombchu-shop', cat: 'shop', name: 'Goron Bomb Shop / Bomb Flowers', area: 'Death Mountain Trail', x: 1155, y: 350, desc: 'Bomb Flowers grow along Death Mountain.' },

    // Magic beans & grottos
    { id: 'gr-kf', cat: 'grotto', name: 'Magic Bean Patch — Kokiri Forest', area: 'Kokiri Forest', x: 1340, y: 940, desc: 'Soft soil. Plant a Magic Bean as a child; the sprout carries you as an adult.' },
    { id: 'gr-lw', cat: 'grotto', name: 'Magic Bean Patch — Lost Woods', area: 'Lost Woods', x: 1418, y: 830, desc: 'Soft soil in the Lost Woods. The grown sprout reaches a high ledge.' },
    { id: 'gr-zr', cat: 'grotto', name: "Magic Bean Patch — Zora's River", area: "Zora's River", x: 1505, y: 712, desc: "Soft soil by Zora's River." },
    { id: 'gr-lh', cat: 'grotto', name: 'Magic Bean Patch — Lake Hylia', area: 'Lake Hylia', x: 690, y: 1100, desc: 'Soft soil by Lake Hylia.' },
    { id: 'gr-gv', cat: 'grotto', name: 'Magic Bean Patch — Gerudo Valley', area: 'Gerudo Valley', x: 490, y: 790, desc: 'Soft soil in Gerudo Valley.' },
    { id: 'gr-grave', cat: 'grotto', name: 'Magic Bean Patch — Graveyard', area: 'Kakariko Graveyard', x: 1322, y: 604, desc: 'Soft soil in the graveyard.' },
    { id: 'gr-dmt', cat: 'grotto', name: 'Magic Bean Patch — Death Mountain Trail', area: 'Death Mountain Trail', x: 1120, y: 455, desc: 'Soft soil on the trail.' },
    { id: 'gr-field', cat: 'grotto', name: 'Secret Grotto — Hyrule Field', area: 'Hyrule Field', x: 980, y: 960, desc: 'Bomb a cracked patch or circle of rocks to open a grotto.' },
    { id: 'gr-field2', cat: 'grotto', name: 'Secret Grotto — Hyrule Field (east)', area: 'Hyrule Field', x: 1110, y: 800, desc: 'Hidden grotto in Hyrule Field with rupees or a cow.' },
    { id: 'gr-kak', cat: 'grotto', name: 'Secret Grotto — near Kakariko', area: 'Kakariko Village', x: 1180, y: 660, desc: 'Hidden grotto near the village entrance.' }
  ],
  guides: [
    { id: 'guide-stones', title: 'Child Link: Spiritual Stones', color: '#34d399', steps: [
      { text: "Kokiri's Emerald — finish Inside the Deku Tree and defeat Queen Gohma.", ids: ['dg-deku'] },
      { text: "Leave the forest, cross Hyrule Field, and meet Princess Zelda at Hyrule Castle. Learn Zelda's Lullaby.", ids: ['wp-zelda', 'dg-ganon'] },
      { text: "Goron's Ruby — get the Goron Bracelet, open Dodongo's Cavern and defeat King Dodongo.", ids: ['dg-dodongo'] },
      { text: "Zora's Sapphire — bring a bottled fish to Lord Jabu-Jabu and defeat Barinade.", ids: ['dg-jabu'] },
      { text: 'Take all three stones to the Temple of Time and pull the Master Sword.', ids: ['wp-prelude'] }
    ]},
    { id: 'guide-medallions', title: 'Adult Link: Six Medallions', color: '#d4a72c', steps: [
      { text: 'Forest Medallion — Forest Temple in the Sacred Forest Meadow (Phantom Ganon).', ids: ['dg-forest'] },
      { text: 'Fire Medallion — Fire Temple in Death Mountain Crater (Volvagia).', ids: ['dg-fire'] },
      { text: 'Water Medallion — Water Temple under Lake Hylia (Morpha).', ids: ['dg-water'] },
      { text: 'Shadow Medallion — Shadow Temple past the Kakariko Graveyard (Bongo Bongo).', ids: ['dg-shadow'] },
      { text: 'Spirit Medallion — Spirit Temple in the Desert Colossus, visited as child and adult (Twinrova).', ids: ['dg-spirit'] },
      { text: 'Light Medallion — received from Rauru after the temples; then enter Ganon\'s Castle.', ids: ['dg-ganon'] }
    ]},
    { id: 'guide-biggoron', title: "Biggoron's Sword Trading Sequence", color: '#fb923c', steps: [
      { text: 'Pocket Egg — from the cucco lady in Kakariko Village (adult, daytime).', ids: ['sh-kak-bazaar'] },
      { text: 'Pocket Cucco hatches overnight; wake Talon at Lon Lon Ranch? Trade the egg, then show the cucco to the sick man in Kakariko for Cojiro.', ids: ['sh-kak-bazaar'] },
      { text: 'Cojiro — give it to the running man in the Lost Woods for the Odd Mushroom.', ids: ['gr-lw'] },
      { text: 'Odd Mushroom — take it to the potion shop hag in Kakariko for the Odd Poultice.', ids: ['sh-kak-bazaar'] },
      { text: "Odd Poultice — give it to the Kokiri girl in the Lost Woods for the Poacher's Saw.", ids: ['gr-lw'] },
      { text: "Poacher's Saw — trade with the carpenter boss in Gerudo Valley for the Broken Goron's Sword.", ids: ['ph-gv'] },
      { text: "Broken Goron's Sword — give it to Biggoron on Death Mountain for the Prescription.", ids: ['dg-fire'] },
      { text: 'Prescription — give it to King Zora for the Eyeball Frog.', ids: ['sh-zora'] },
      { text: 'Eyeball Frog — take it quickly to the Lakeside Laboratory for the Eye Drops.', ids: ['sh-lab'] },
      { text: 'Eye Drops — return them to Biggoron before they expire for the Claim Check, then claim Biggoron\'s Sword.', ids: ['dg-fire'] }
    ]},
    { id: 'guide-masks', title: 'Happy Mask Shop Trading Sequence', color: '#f472b6', steps: [
      { text: 'Borrow the Keaton Mask from the Happy Mask Shop in the Market and sell it to the guard in Kakariko.', ids: ['sh-mask', 'sh-kak-bazaar'] },
      { text: 'Skull Mask — sell it to the skull kid in the Lost Woods.', ids: ['gr-lw'] },
      { text: 'Spooky Mask — sell it to the graveyard kid in Kakariko.', ids: ['ph-grave'] },
      { text: 'Bunny Hood — sell it to the running man in Hyrule Field.', ids: ['ph-field'] },
      { text: 'Mask of Truth — borrow it and show it to the Gossip Stones for hints.', ids: ['sh-mask'] }
    ]}
  ]
};
