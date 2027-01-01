/* The Legend of Zelda: Ocarina of Time (Nintendo Switch 2) — Collectible Guides & Full Play-Order Walkthrough
   Written fresh for the Switch 2 remake. Preserves existing guide step IDs in loz_oot_map_v1. */
(function () {
  const D = window.OOT_DATA;
  if (!D) return;

  const st = (text, ids, opts) => Object.assign({ text, ids: ids || [] }, opts || {});

  // ===== 1. GUIDES TAB (Collectibles, All 36 Pieces of Heart, Items, Weapons, Songs, Masks) =====
  D.guideGroups = [
    {
      id: 'hearts', title: 'Heart Containers & All 36 Pieces of Heart', color: '#ef4444',
      guides: [
        { id: 'g-hc', title: 'All 8 Boss Heart Containers', color: '#ef4444', icon: 'heart-container', steps: [
          st('1. Queen Gohma — Inside the Deku Tree (B2). Wait for its mandibles to uncover its eye (Switch 2), stun, and slash.', ['zk-hc-gohma']),
          st('2. King Dodongo — Dodongo’s Cavern (1F). Toss a Bomb into its open mouth; run along the lava rim to avoid its roll.', ['zm-hc-dodongo']),
          st('3. Barinade — Inside Jabu-Jabu’s Belly (1F). Cut ceiling stalks with Boomerang, wait out its Switch 2 ground spin, then stun and slash.', ['zz-hc-jabu']),
          st('4. Phantom Ganon — Forest Temple (B2). Volley his orbs and Hookshot right to him when stunned (Switch 2).', ['zk-hc-phantom']),
          st('5. Volvagia — Fire Temple (1F). Hammer its head when it pops up (Ice Arrows freeze it in Switch 2!).', ['dm-hc-volvagia']),
          st('6. Morpha — Water Temple (3F). Longshot the red nucleus out of the water and dodge the expanded tentacle slams.', ['lh-hc-morpha']),
          st('7. Bongo Bongo — Shadow Temple (B4). Shoot hands once their purple glow fades (Switch 2), reveal eye with Lenses of Truth.', ['gy-hc-bongo']),
          st('8. Twinrova — Spirit Temple (4F). Deflect 3 blasts in Phase 1 (watch fake-outs), then absorb 3 matching blasts in Phase 2.', ['dc-hc-twinrova'])
        ]},
        { id: 'g-ph', title: 'All 36 Pieces of Heart (Switch 2 Remake Order)', color: '#ef4444', icon: 'heart-piece', steps: [
          st('#1 Lon Lon Ranch — Push crates in the southwest silo and crawl into the hidden hole (Child).', ['zl-ph']),
          st('#2 Kakariko Village — Cucco-glide from behind the Windmill (or Adult Hookshot) to the man on the blue roof.', ['ph-2']),
          st('#3 Kakariko Graveyard — Dampé’s Heart-Pounding Gravedigging Tour (18:00–21:00, faster in Switch 2!).', ['ph-3']),
          st('#4 Kakariko Graveyard — Pull the back-right flower grave, defeat the ReDead, and play Sun’s Song.', ['ph-4']),
          st('#5 Lost Woods — Repeat three melodies on the lower stump with the two Skull Kids (Child).', ['ph-5']),
          st('#6 Lost Woods — Play Saria’s Song for the lone Skull Kid immediately left of the Kokiri entrance.', ['ph-6']),
          st('#7 Goron City — Light all lower torches to spin the giant pot, then toss a Bomb inside from 2F.', ['ph-7']),
          st('#8 Kakariko Village — Ride the owl from Death Mountain Summit to Impa’s roof, drop into the cow cage.', ['ph-8']),
          st('#9 Castle Town Market — Win the Piece of Heart grand prize at Bombchu Bowling Alley (Child).', ['ph-9']),
          st('#10 Castle Town Market — Lead the white dog Richard back to the Back Alley lady at night (Child).', ['ph-10']),
          st('#11 Zora’s River — Carry a Cucco up the river (or Adult Hover Boots) onto the lower stone pillar.', ['ph-11']),
          st('#12 Zora’s River — Glide from the upper waterfall bend back onto the high isolated ledge.', ['ph-12']),
          st('#13 Zora’s Domain — Light every torch down to the two behind the waterfall using Deku Sticks.', ['ph-13']),
          st('#14 Lake Hylia — Catch a 55cm+ fish at the Fishing Hole as Child Link.', ['ph-14']),
          st('#15 Gerudo Valley — Cucco-glide from left of the bridge to the southwest ledge and smash the crate.', ['ph-15']),
          st('#16 Gerudo Valley — Glide or climb to the hidden alcove behind the northern canyon waterfall.', ['ph-16']),
          st('#17 Kakariko Graveyard — Plant a Magic Bean as Child, ride it up as Adult, and smash the cliff crate.', ['ph-17']),
          st('#18 Kakariko Windmill — Exit Dampé’s Race onto the upper Windmill ledge and jump to the spinning platform.', ['ph-18']),
          st('#19 Kakariko Graveyard — Beat Dampé’s Ghost Race a second time in under 1:00.', ['ph-19']),
          st('#20 Lake Hylia — Plant a Magic Bean beside the Lakeside Lab as Child and ride it to the roof as Adult.', ['ph-20']),
          st('#21 Death Mountain Trail — Plant a Magic Bean beside Dodongo’s Cavern as Child and ride it to the roof (required in Switch 2).', ['ph-21']),
          st('#22 Death Mountain Crater — Climb down the twin grates on the south rim into the wall niche.', ['ph-22']),
          st('#23 Kakariko Village — Collect 50 Gold Skulltula Tokens and visit the House of Skulltula.', ['ph-23']),
          st('#24 Death Mountain Crater — Warp with Bolero as Child to plant a Magic Bean, then ride it to the volcanic spire as Adult.', ['ph-24']),
          st('#25 Zora’s Fountain — Hop across the floating icebergs on the east side as Adult Link.', ['ph-25']),
          st('#26 Zora’s Fountain — Sink to the deep underwater floor with Iron Boots (+ Zora Tunic).', ['ph-26']),
          st('#27 Lake Hylia — Dive to the bottom of the Lakeside Lab tank with the Golden Scale (no Iron Boots).', ['ph-27']),
          st('#28 Zora’s River — Play Song of Storms for the five frogs on the log as Child Link.', ['ph-28']),
          st('#29 Zora’s River — Play all 5 non-warp songs for the frogs, then win their rhythm game.', ['ph-29']),
          st('#30 Castle Town Market — Use Lenses of Truth at the Treasure Chest Shop at night to reach the final chest.', ['ph-30']),
          st('#31 Gerudo’s Fortress — Climb the ladder outside the jail cell and Longshot east onto the rooftop chest.', ['ph-31']),
          st('#32 Gerudo’s Fortress — Score 1,000+ points at Horseback Archery on Epona.', ['ph-32']),
          st('#33 Evil Desert Colossus — Plant a Magic Bean outside Spirit Temple as Child and ride it to the stone arch as Adult.', ['ph-33']),
          st('#34 Hyrule Field (Switch 2 NEW) — Inspect the empty chest & Fairy Note under the Gerudo-road rock outcrop as Adult, then open it as Child!', ['ph-34']),
          st('#35 Hyrule Field (Switch 2 NEW) — Read the Fairy Note by the lone tree east of Castle Town moat as Adult, then give the password to the Child grotto Scrub (100 Rupees).', ['ph-35']),
          st('#36 Death Mountain Crater (Switch 2 MOVED from Ice Cavern!) — Enter the Crater from the Summit as Child Link, run deep left, and buy it from the fireproof Business Scrub for 100 Rupees.', ['ph-36']),
          st('Bonus Reference: Lake Hylia Fence Grotto — Bomb the fenced square north of Lake Hylia and dive/sink to the pool floor.', ['ph-field-lake'])
        ]}
      ]
    },
    {
      id: 'items', title: 'Key Items, Gear & All 4 Bottles', color: '#a855f7',
      guides: [
        { id: 'g-items', title: 'Essential Items, Tunics, Boots & Bottles', color: '#a855f7', icon: 'longshot', steps: [
          st('Fairy Slingshot — 2F big chest inside the Great Deku Tree (Child).', ['d-deku-slingshot']),
          st('Goron’s Bracelet — Play Saria’s Song for Darunia in Goron City.', ['item-bracelet']),
          st('Bomb Bag (20) — 2F chest in Dodongo’s Cavern; upgrades at Goron City rolling Goron & Bombchu Bowling.', ['d-dod-bombbag', 'item-goron-tunic']),
          st('Silver Scale & Golden Scale — Zora’s Domain diving game (Child) and Lake Hylia 65cm+ fish (Adult).', ['item-silver-scale', 'item-golden-scale']),
          st('Boomerang — 1F western Stinger room inside Jabu-Jabu’s Belly.', ['d-jabu-boom']),
          st('Epona — Learn Epona’s Song as Child, beat Ingo twice at Adult Lon Lon Ranch, and jump the fence.', ['zl-epona', 'wp-epona']),
          st('Hookshot → Longshot — Dampé’s Graveyard Race (Hookshot) → Dark Link room on 3F of Water Temple (Longshot).', ['item-hookshot', 'd-wat-longshot']),
          st('Fairy Bow — 2F Stalfos room in the Forest Temple.', ['d-for-bow']),
          st('Goron Tunic & Zora Tunic — Free from Adult rolling Goron in Goron City; thaw King Zora with Blue Fire.', ['item-goron-tunic', 'item-zora-tunic']),
          st('Megaton Hammer — 5F timed pillar dash in the Fire Temple.', ['d-fire-hammer']),
          st('Iron Boots & Hover Boots — Ice Cavern 1F (White Wolfos) and Shadow Temple B2 (Dead Hand).', ['d-ice-boots', 'd-sha-hover']),
          st('Lenses of Truth — Bottom of the Well B1 (Switch 2: crawlspace behind the central fountain).', ['d-well-lens']),
          st('Silver Gauntlets → Golden Gauntlets — Spirit Temple Child 2F → Ganondorf’s Castle Shadow Trial.', ['d-spi-gauntlets', 'd-gan-gauntlets']),
          st('Mirror Shield — Spirit Temple Adult 3F (outdoor statue hand).', ['d-spi-mirror']),
          st('All 4 Empty Bottles — (1) Talon’s Super Cuccos, (2) Anju’s 7 Cuccos in Kakariko, (3) Ruto’s Letter in Lake Hylia, (4) 10 Big Poes in Hyrule Field (purple lanterns in Switch 2!).', ['zl-talon', 'item-bottle-cucco', 'item-bottle-ruto', 'item-bottle-poe'])
        ]}
      ]
    },
    {
      id: 'weapons', title: 'Weapons, Arrows & Biggoron’s Sword', color: '#e0b84c',
      guides: [
        { id: 'g-weapons', title: 'Swords, Arrows & Capacity Upgrades', color: '#e0b84c', icon: 'biggoron-sword', steps: [
          st('Kokiri Sword & Deku Shield — Southwest crawlspace & Kokiri Shop (40 Rupees).', ['zk-sword', 'zk-shop']),
          st('Hylian Shield — Market Bazaar (80 Rupees, or free under the Graveyard flower grave).', ['zm-bazaar']),
          st('Master Sword — Temple of Time after collecting all 3 Spiritual Stones.', ['zm-tot']),
          st('Fire Arrows — Shoot the rising sun from Lake Hylia’s center island after Water Temple.', ['item-fire-arrows']),
          st('Ice Arrows — Gerudo Training Ground central locked-door maze (freezes Volvagia in Switch 2!).', ['d-gtg-icearrow']),
          st('Light Arrows — Return to the Temple of Time after earning all 6 Medallions.', ['dg-ganon']),
          st('Quiver Upgrades (40 / 50) — Adult Kakariko Shooting Gallery (40) & 1,500+ at Horseback Archery (50).', ['item-quiver-kak', 'ph-32']),
          st('Deku Seed / Stick / Nut Upgrades — Lost Woods Target, Market Shooting Gallery, and Forest Stage mask grotto.', ['item-seed-up', 'zm-shoot', 'item-stick-up'])
        ]},
        { id: 'g-biggoron', title: "Biggoron's Sword — Full Trading Chain (Adult)", color: '#f59e0b', icon: 'biggoron-sword', steps: [
          st('1. Pocket Egg → Pocket Cucco: Talk to Anju (Cucco Lady) in Kakariko Village, wait until morning, and wake Talon in the house beside the Bazaar.', ['kakariko']),
          st('2. Cojiro: Return the Pocket Cucco to Anju for her blue Cucco Cojiro.', ['kakariko']),
          st('3. Odd Mushroom (Timed!): Take Cojiro to Grog (the gloomy man) in the Lost Woods (first Left from Kokiri Forest).', ['lost-woods']),
          st('4. Odd Potion: Dash to Kakariko’s Secret Medicine Shop (behind the Potion Shop) before the timer runs out.', ['kakariko']),
          st('5. Poacher’s Saw: Bring the Odd Potion back to the Lost Woods stump to trade with the Kokiri girl.', ['lost-woods']),
          st('6. Broken Goron’s Sword: Cross Gerudo Valley bridge (Epona or Longshot) and hand the saw to the Head Carpenter.', ['gerudo']),
          st('7. Prescription: Climb Death Mountain Trail to the summit and show the Broken Sword to Biggoron.', ['item-biggoron']),
          st('8. Eyeball Frog (Timed!): Deliver the Prescription to thawed King Zora in Zora’s Domain.', ['item-zora-tunic']),
          st('9. World’s Finest Eye Drops (Timed!): Ride Epona straight to Lake Hylia’s Lakeside Laboratory before the frog spoils.', ['lakehylia']),
          st('10. Claim Check → Biggoron’s Sword: Race the Eye Drops back to Biggoron on Death Mountain Summit, play Sun’s Song 6 times, and claim the unbreakable Biggoron’s Sword!', ['item-biggoron'])
        ]}
      ]
    },
    {
      id: 'masks', title: 'Happy Mask Shop Trading Sequence', color: '#10b981',
      guides: [
        { id: 'guide-masks', title: 'Mask Trading Chain → Mask of Truth (Child)', color: '#10b981', icon: 'mask-of-truth', steps: [
          st('1. Keaton Mask: Borrow from Happy Mask Shop and sell to the Death Mountain Gate guard in Kakariko Village.', ['zm-mask', 'kakariko']),
          st('2. Skull Mask: Pay back the shopkeeper, borrow Skull Mask, and sell it to the Skull Kid (first Left in Lost Woods).', ['zm-mask', 'ph-6']),
          st('3. Spooky Mask: Sell to the boy wandering Kakariko Graveyard during the day.', ['zm-mask', 'graveyard']),
          st('4. Bunny Hood: Sell to the Running Man sprinting around Hyrule Field (sit and wait for him to stop at dusk; fills your wallet!).', ['zm-mask', 'hyrule-field']),
          st('5. Mask of Truth: Pay back the shopkeeper to unlock the Mask of Truth (read Gossip Stones & win the Forest Stage Deku Nut upgrade!).', ['zm-mask', 'item-stick-up'])
        ]}
      ]
    }
  ];

  // ===== 2. DEDICATED WALKTHROUGH TAB (Start-to-Finish Play Order, Child & Adult Link + Dungeon Boss Strategies) =====
  D.walkthrough = [
    {
      part: 'Part 1 — Child Link (The Three Spiritual Stones)',
      color: '#22c55e',
      chapters: [
        {
          id: 'wt-1', title: '1. Kokiri Forest & Prep', icon: 'kokiri-sword', photo: 'kokiri-forest',
          summary: 'Grab the Kokiri Sword and Deku Shield so Mido lets you visit the Great Deku Tree.',
          steps: [
            st('Head to the southwest training yard, crawl through the hole in the fence, dodge the rolling boulder, and open the Kokiri Sword chest.', ['zk-sword']),
            st('Gather 40 Rupees around the village (stepping stones, house roofs, grass) and buy the Deku Shield at Kokiri Shop.', ['zk-shop']),
            st('Optional: Catch Bugs under rocks and drop them in the soft soil beside the shop for an early Gold Skulltula.', ['zk-bean1']),
            st('Equip both sword and shield, speak to Mido on the east path, and enter the Great Deku Tree.', ['zk-deku'])
          ]
        },
        {
          id: 'wt-2', title: '2. Inside the Deku Tree (Dungeon)', icon: 'slingshot', photo: 'deku-1f',
          summary: '5 floors (3F → B2). Switch 2 change: B1 cracked wall is now a spider web, and Gohma shields its eye.',
          steps: [
            st('1F → 2F: Climb the vines on the east wall to 2F, defeat the Deku Scrub by bouncing its nut back with your Deku Shield, and cross the falling platforms to claim the Fairy Slingshot.', ['d-deku-slingshot']),
            st('2F: Shoot the ladder above the exit door to climb down, grab the Compass & 2F Gold Skulltula in the side room, then climb to 3F.', ['d-deku-gs-compass']),
            st('3F → B1: Jump cleanly from the upper ledge onto the 1F center spider web to break through into B1.', ['d-deku-1f-web']),
            st('B1: Step on the floor switch to light a torch, burn the cobweb door, dive in the water room to hit the underwater switch, push the block, and burn the Switch 2 webbed wall to drop into B2.', ['d-deku-gs-b1']),
            st('B2 Boss (Queen Gohma): Defeat the three Deku Scrubs in 2-3-1 order. Look up at the ceiling to trigger Gohma. Wait until its mandibles uncover its flashing red eye, stun with Deku Nut/Slingshot, slash, and claim the Heart Container & Kokiri’s Emerald!', ['zk-hc-gohma'])
          ]
        },
        {
          id: 'wt-3', title: '3. Hyrule Castle, Lon Lon Ranch & Lost Woods', icon: 'ocarina', photo: 'castle-courtyard',
          summary: 'Meet Princess Zelda, learn Zelda’s Lullaby, Epona’s Song, Saria’s Song, and Sun’s Song.',
          steps: [
            st('Exit Kokiri Forest (Saria gives you the Fairy Ocarina) and cross Hyrule Field north to Castle Town Market. Grab the Hylian Shield at the Bazaar if you have 40–80 Rupees.', ['zm-bazaar']),
            st('At Hyrule Castle, speak to Malon by the vines for the Pocket Egg, wait for morning, wake Talon by the moat, push the milk crates into the water, and sneak past the courtyard guards to meet Princess Zelda (Zelda’s Letter + Zelda’s Lullaby).', ['hc-zelda', 'wp-zelda']),
            st('Stop at Lon Lon Ranch: learn Epona’s Song from Malon in the corral, win Bottle #1 from Talon’s Super Cuccos, and grab Piece of Heart #1 in the southwest silo.', ['wp-epona', 'zl-talon', 'zl-ph']),
            st('Return to Kokiri Forest → Lost Woods (follow the loudest music: Right, Left, Right, Left, Straight, Left, Right) into Sacred Grove to learn Saria’s Song from Saria. Also grab Pieces of Heart #5 & #6 in Lost Woods!', ['wp-saria', 'ph-5', 'ph-6'])
          ]
        },
        {
          id: 'wt-4', title: '4. Kakariko Village, Graveyard & Goron City', icon: 'goron-bracelet', photo: 'darunia-room',
          summary: 'Round up Anju’s Cuccos, learn Sun’s Song, and earn the Goron’s Bracelet from Darunia.',
          steps: [
            st('In Kakariko Village, toss Anju’s 7 Cuccos into her pen for Empty Bottle #2, and show Zelda’s Letter to the Death Mountain gate guard.', ['item-bottle-cucco', 'kakariko']),
            st('Visit Kakariko Graveyard: play Zelda’s Lullaby at the Royal Family’s Tomb to learn Sun’s Song (plus grab Pieces of Heart #3 & #4).', ['wp-sun', 'ph-3', 'ph-4']),
            st('Climb Death Mountain Trail into Goron City. Descend to the bottom floor, play Zelda’s Lullaby on the rug, then play Saria’s Song for Darunia to earn the Goron’s Bracelet.', ['item-bracelet']),
            st('Exit to Death Mountain Trail, lift the Bomb Flower on the upper ledge, and drop it onto the boulder sealing Dodongo’s Cavern.', ['dmt-dodongo'])
          ]
        },
        {
          id: 'wt-5', title: "5. Dodongo's Cavern (Dungeon)", icon: 'bomb-bag', photo: 'dodongo',
          summary: '2 floors. Claim the Bomb Bag and defeat King Dodongo (Switch 2: spawns Baby Dodongos & roll breaks shield duck).',
          steps: [
            st('1F: Blast the cracked wall right of the main lava hall, defeat the Baby Dodongos, and blow up the chain of Bomb Flowers around the giant staircase to lower it.', ['d-dod-gs']),
            st('2F: Climb the stairs, clear the first Lizalfos room, shoot the eye switches past the fire pillars, and open the big chest for the Bomb Bag (20).', ['d-dod-bombbag']),
            st('2F → 1F: Cross the high bridge above the giant Dodongo skull and drop a Bomb into each eye socket to open its mouth.', ['d-dod-bombbag']),
            st('1F Boss (King Dodongo): Toss a Bomb into his mouth as he inhales, then slash (watch out for Baby Dodongos after hit #1 and run along the outer rim when he rolls!). Claim the Heart Container & Goron’s Ruby.', ['zm-hc-dodongo']),
            st('Post-dungeon upgrades: Climb to Death Mountain Summit for the Magic Meter Great Fairy, bomb the Hyrule Castle boulder for Din’s Fire, and stock up on Magic Beans at Zora’s River.', ['gf-dmt', 'hc-fairy', 'zr-bean'])
          ]
        },
        {
          id: 'wt-6', title: "6. Zora's River, Domain & Jabu-Jabu's Belly", icon: 'boomerang', photo: 'jabu-1f',
          summary: 'Earn the Silver Scale, rescue Princess Ruto, and clear the streamlined Switch 2 Jabu-Jabu’s Belly.',
          steps: [
            st('Play Zelda’s Lullaby on the Triforce emblem at the end of Zora’s River to part the waterfall into Zora’s Domain.', ['zora-river']),
            st('Win the Silver Scale from the Zora diving minigame, take the underwater shortcut to Lake Hylia to dive for Ruto’s Letter (Bottle #3), and show it to King Zora.', ['item-silver-scale', 'item-bottle-ruto']),
            st('Scoop a Fish into a Bottle in Zora’s Domain/Fountain and drop it in front of Lord Jabu-Jabu to enter.', ['zf-jabu']),
            st('Jabu-Jabu 1F/B1: Follow Princess Ruto through the streamlined Switch 2 rear corridor, defeat the Stingers for the Boomerang, sever the parasites, and beat Big Octo (no arena spikes in Switch 2!).', ['d-jabu-boom']),
            st('Boss (Barinade): Cut its 3 ceiling stalks with the Boomerang, destroy the orbiting Bari, wait for its Switch 2 ground-spin to end, then stun and slash for the Heart Container & Zora’s Sapphire.', ['zz-hc-jabu'])
          ]
        }
      ]
    },
    {
      part: 'Part 2 — Adult Link (The Six Medallions & Finale)',
      color: '#e0b84c',
      chapters: [
        {
          id: 'wt-7', title: '7. Temple of Time, Epona & Hookshot', icon: 'master-sword', photo: 'dampe-race',
          summary: 'Become Adult Link, win Epona, and claim the Hookshot from Dampé’s Ghost Race.',
          steps: [
            st('Approach Castle Town Market with all 3 Spiritual Stones, dive into the moat for the Ocarina of Time (Song of Time), and pull the Master Sword in the Temple of Time.', ['wp-time', 'zm-tot']),
            st('Visit Lon Lon Ranch: summon Epona with Epona’s Song, beat Ingo in two races, and jump the outer fence to keep Epona.', ['zl-epona']),
            st('Head to Kakariko Graveyard, pull back Dampé’s flower grave on the left, and race his ghost to win the Hookshot (plus grab Piece of Heart #18 in the Windmill!).', ['item-hookshot', 'ph-18'])
          ]
        },
        {
          id: 'wt-8', title: '8. Forest Temple (Dungeon)', icon: 'bow', photo: 'forest-temple',
          summary: 'Switch 2: first door is locked (grab courtyard key!), twisted hallway frames show state, and Stone Tower has an elevator.',
          steps: [
            st('Navigate Lost Woods → Sacred Grove, learn Minuet of Forest from Sheik, and Hookshot the branch into the Forest Temple.', ['wp-minuet', 'zk-forest']),
            st('1F Courtyard: Climb the vines on the right tree for your first Small Key (the Switch 2 locked entrance door ensures you never miss it!).', ['d-for-gs']),
            st('2F: Push the colored blocks, watch the Switch 2 eye-switch hallway frames, and defeat the Stalfos trio to claim the Fairy Bow.', ['d-for-bow']),
            st('Hunt all 4 Poe Sisters (shoot Joelle & Beth’s paintings, solve Amy’s timed block puzzle, and strike the spinning Meg clone) to unlock the B2 elevator.', ['d-for-bow']),
            st('B2 Boss (Phantom Ganon): Shoot the real rider emerging from a purple portal, then play energy tennis — in Switch 2 you can Hookshot right to him when stunned! Claim the Heart Container & Forest Medallion.', ['zk-hc-phantom'])
          ]
        },
        {
          id: 'wt-9', title: '9. Fire Temple (Dungeon)', icon: 'hammer', photo: 'fire-temple',
          summary: 'Free the Gorons, claim the Megaton Hammer, and defeat Volvagia (Ice Arrows freeze it in Switch 2!).',
          steps: [
            st('Stop the rolling Goron in Adult Goron City with a Bomb for the free Goron Tunic, enter Death Mountain Crater via Darunia’s Room, Hookshot the bridge for Bolero of Fire, and descend into the Fire Temple.', ['item-goron-tunic', 'wp-bolero', 'dmc-fire']),
            st('1F–4F: Rescue trapped Gorons for Small Keys as you climb. In the 3F Flame Wall maze, the Switch 2 floor switch turns off every wall at once!', ['d-fire-gs']),
            st('4F–5F: Beat the Flare Dancer on 4F, climb to 5F, hit the timed switch, and sprint carefully around the rim for the Megaton Hammer.', ['d-fire-hammer']),
            st('Smash the 5F stone pillar down to 1F, grab the Boss Key in the 1F cell, and face Volvagia: hammer its head when it surfaces (or freeze it with Ice Arrows first!) and slash for the Heart Container & Fire Medallion.', ['dm-hc-volvagia'])
          ]
        },
        {
          id: 'wt-10', title: '10. Ice Cavern & Water Temple', icon: 'longshot', photo: 'water-temple',
          summary: 'Get Iron Boots & Zora Tunic, then breeze through the Switch 2 4-key Water Temple.',
          steps: [
            st('Cross the ice floes in Adult Zora’s Fountain into Ice Cavern. Bottle Blue Fire, solve the ice-block puzzle, beat the White Wolfos for Iron Boots + Serenade of Water, and bottle extra Blue Fire.', ['d-ice-boots', 'wp-serenade']),
            st('Pour Blue Fire on King Zora in Zora’s Domain for the Zora Tunic, then sink beneath Lake Hylia into the Water Temple.', ['item-zora-tunic', 'lh-water']),
            st('Water Temple (Switch 2 4-Key Route): Meet Ruto on 1F, raise/lower water using the three Triforce emblems (the Switch 2 map displays current water level!), and check the lattice walls for sightlines.', ['d-wat-gs']),
            st('3F: Defeat Dark Link (Megaton Hammer or Din’s Fire) to claim the Longshot, then grab the Boss Key in B1.', ['d-wat-longshot']),
            st('3F Boss (Morpha): Longshot the red nucleus out of the water and watch for Morpha’s new Switch 2 multi-tentacle slam phases. Claim the Heart Container & Water Medallion, then shoot the morning sun on Lake Hylia for Fire Arrows!', ['lh-hc-morpha', 'item-fire-arrows'])
          ]
        },
        {
          id: 'wt-11', title: '11. Bottom of the Well & Shadow Temple', icon: 'hover-boots', photo: 'shadow-ship',
          summary: 'Drain Kakariko Well for the Lenses of Truth, then conquer the Shadow Temple and Bongo Bongo.',
          steps: [
            st('Enter Kakariko Village after Water Temple to learn Nocturne of Shadow from Sheik, and learn Song of Storms from the Windmill man.', ['wp-nocturne', 'wp-storms']),
            st('Return to Child Link at Temple of Time, play Song of Storms in Kakariko Windmill, and enter Bottom of the Well. Play Zelda’s Lullaby at the B1 fountain, take the Switch 2 crawlspace behind it, drop through the illusion floor to beat Dead Hand, and grab the Lenses of Truth.', ['d-well-lens']),
            st('Warp to Graveyard cliff as Adult Link, cast Din’s Fire on the pedestal, and enter Shadow Temple. Clear B1/B2 for the Hover Boots.', ['gy-shadow', 'd-sha-hover']),
            st('B3–B4: Cross the guillotine/scythe halls, ride the Ghost Ship, bomb/hammer the Switch 2 near-side bird statue to form the bridge, destroy the webbed Boss Key compactor, and hover across to Bongo Bongo.', ['d-sha-gs']),
            st('B4 Boss (Bongo Bongo): Shoot both hands once their purple glow fades (Switch 2), reveal the eye with Lenses of Truth, shoot it, and slash for the Heart Container & Shadow Medallion.', ['gy-hc-bongo'])
          ]
        },
        {
          id: 'wt-12', title: "12. Gerudo's Fortress, Mirage Desert & Spirit Temple", icon: 'mirror-shield', photo: 'spirit-temple',
          summary: 'Rescue the carpenters, cross the Mirage Desert, and clear both Child & Adult sides of the Spirit Temple.',
          steps: [
            st('Jump the broken Gerudo Valley bridge with Epona (or Longshot), rescue all 4 carpenters in Gerudo’s Fortress for the Gerudo Pass, and optionally clear Gerudo Training Ground for Ice Arrows.', ['item-gerudo-pass', 'd-gtg-icearrow']),
            st('Cross the Mirage Desert (Switch 2 name for Haunted Wasteland) following the red flags and the Poe Guide (Lenses of Truth) to Evil Desert Colossus. Step in and out of Spirit Temple for Requiem of Spirit.', ['wp-requiem', 'dc-spirit']),
            st('Child Side (1F–2F): Warp back as Child Link, crawl left, solve the Sun-block rooms, beat the Iron Knuckle, and exit to the statue hand for the Silver Gauntlets.', ['d-spi-gauntlets']),
            st('Adult Side (1F–4F): Push the 1F silver block, climb the Switch 2 mechanical split walls, beat the 3F Iron Knuckle for the Mirror Shield, and reflect sunlight onto the giant statue’s face.', ['d-spi-mirror']),
            st('4F Boss (Twinrova): Reflect 3 opposite blasts in Phase 1 (watch Switch 2 fake-outs!), then absorb 3 matching blasts in Phase 2 to fire the counter-beam and claim the Heart Container & Spirit Medallion.', ['dc-hc-twinrova'])
          ]
        },
        {
          id: 'wt-13', title: "13. Inside Ganondorf's Castle & Final Battle", icon: 'light-arrow', photo: 'ganon-tower',
          summary: 'Claim the Light Arrows, dispel all Six Barriers, ride the merged Tower elevator, and defeat Ganondorf & Ganon.',
          steps: [
            st('Return to Temple of Time with all 6 Medallions to receive the Light Arrows from Princess Zelda.', ['zm-tot']),
            st('Cross the Rainbow Bridge into Ganondorf’s Castle. Clear all Six Barrier Trials on 1F — don’t miss the Golden Gauntlets in the Shadow Trial (and visit the Double Defense Great Fairy outside!).', ['d-gan-gauntlets', 'ge-fairy']),
            st('Ride the Switch 2 base elevator up the seamlessly merged Ganondorf’s Tower, defeat the Dinolfos, Stalfos, and Iron Knuckles for the Boss Key, and unlock Ganondorf’s Chamber directly.', ['d-gan-boss']),
            st('Defeat Ganondorf (volley orbs → Light Arrow → Longshot in to slash!), survive the expanded Switch 2 castle escape with Zelda, then strike Ganon’s tail and deliver the final Master Sword blow!', ['d-gan-boss'])
          ]
        }
      ]
    }
  ];
})();
