export type WalkStep = {
  id: string;
  text: string;
  note?: string;
};

export type WalkChapter = {
  id: string;
  number: number;
  era: "Child" | "Adult";
  title: string;
  summary: string;
  steps: WalkStep[];
};

export const WALKTHROUGH: WalkChapter[] = [
  {
    id: "ch1",
    number: 1,
    era: "Child",
    title: "Kokiri Forest",
    summary: "Kokiri Sword, Deku Shield, entering the Deku Tree",
    steps: [
      { id: "ch1-s1", text: "Wake in Link's house and talk to Navi, then leave for the village." },
      { id: "ch1-s2", text: "Speak with Saria by the Kokiri shop and learn the village layout." },
      { id: "ch1-s3", text: "Enter the training maze, crawl the hole, and open the chest for the Kokiri Sword." },
      { id: "ch1-s4", text: "Collect 40 Rupees from grass, pots, and rocks, then buy the Deku Shield at the shop." },
      { id: "ch1-s5", text: "Show Mido the sword and shield, then enter the Deku Tree meadow." },
      { id: "ch1-s6", text: "Speak with the Great Deku Tree and accept the quest to break the curse." },
    ],
  },
  {
    id: "ch2",
    number: 2,
    era: "Child",
    title: "Inside the Deku Tree",
    summary: "Slingshot, 2-3-1 scrub order, Queen Gohma",
    steps: [
      { id: "ch2-s1", text: "Climb the vines, jump to the center web, and drop to B1." },
      { id: "ch2-s2", text: "Light the two torches, open the gated chest, and take the Dungeon Map." },
      { id: "ch2-s3", text: "Burn the web on 2F, defeat the Deku Baba, and take the Fairy Slingshot from the chest." },
      { id: "ch2-s4", text: "Shoot the Skullwalltula, climb back up, and use the slingshot on the 3F ladder switch." },
      { id: "ch2-s5", text: "Burn the web to the Compass room, raise the water, and recover the Compass." },
      { id: "ch2-s6", text: "Drop through the basement web again and burn the large floor web above the water." },
      {
        id: "ch2-s7",
        text: "In the Deku Scrub room, defeat them in 2-3-1 order, then hear the 2-3-1 clue for Queen Gohma.",
        note: "Hit the middle scrub, then the right scrub, then the left scrub.",
      },
      { id: "ch2-s8", text: "Light the two torches in the next room, enter the Gohma Larva room, and clear the larvae." },
      { id: "ch2-s9", text: "Stun Queen Gohma with the slingshot when her eye turns red, then slash until she falls." },
      { id: "ch2-s10", text: "Take the Heart Container, step into the blue warp, and receive the Kokiri's Emerald." },
    ],
  },
  {
    id: "ch3",
    number: 3,
    era: "Child",
    title: "Hyrule Castle, Zelda & Kakariko / Lost Woods",
    summary: "Zelda's Lullaby, Saria's Song, Darunia, Goron's Bracelet",
    steps: [
      { id: "ch3-s1", text: "Leave Kokiri Forest, cross Hyrule Field, and enter Hyrule Castle Market before nightfall." },
      { id: "ch3-s2", text: "Talk to Malon in the market, then take the castle path and wake Talon with the egg or Cucco." },
      { id: "ch3-s3", text: "Sneak past the guards in the castle courtyard using vines, crates, and the moat." },
      { id: "ch3-s4", text: "Meet Zelda, receive Zelda's Letter, and learn Zelda's Lullaby from Impa." },
      { id: "ch3-s5", text: "Visit Lon Lon Ranch, speak with Malon, and learn Epona's Song if you play for her." },
      { id: "ch3-s6", text: "Enter Kakariko Village, talk to the villagers, and take Death Mountain Trail." },
      { id: "ch3-s7", text: "Reach Goron City, play Zelda's Lullaby for Darunia, and learn he still will not help." },
      { id: "ch3-s8", text: "Go through Lost Woods to Sacred Forest Meadow and meet Saria on the stump." },
      { id: "ch3-s9", text: "Learn Saria's Song, return to Darunia, play it, and receive the Goron's Bracelet." },
      { id: "ch3-s10", text: "Pick up a Bomb Flower with the bracelet and open Dodongo's Cavern." },
    ],
  },
  {
    id: "ch4",
    number: 4,
    era: "Child",
    title: "Dodongo's Cavern",
    summary: "Bomb Bag, King Dodongo",
    steps: [
      { id: "ch4-s1", text: "Bomb the blocked walls and climb the central chamber to the first floor." },
      { id: "ch4-s2", text: "Use Bomb Flowers to open the map room and take the Dungeon Map." },
      { id: "ch4-s3", text: "Rescue the trapped Gorons as you climb and collect bombs from their gifts." },
      { id: "ch4-s4", text: "Light the eyes of the giant Dodongo skull and enter the upper halls." },
      { id: "ch4-s5", text: "Take the Compass, then bomb the two Dodongo skull statues on the upper ledge." },
      { id: "ch4-s6", text: "Drop into King Dodongo's arena and throw bombs into his mouth when he inhales." },
      { id: "ch4-s7", text: "Slash King Dodongo while he is stunned, then take the Heart Container and Goron's Ruby." },
    ],
  },
  {
    id: "ch5",
    number: 5,
    era: "Child",
    title: "Zora's River, Zora's Domain & Inside Jabu-Jabu's Belly",
    summary: "Silver Scale, Ruto's Letter, Boomerang, Barinade",
    steps: [
      { id: "ch5-s1", text: "Play Zelda's Lullaby at the Zora River waterfall to open Zora's Domain." },
      { id: "ch5-s2", text: "Win the diving game for the Silver Scale, then swim deeper in the domain pool." },
      { id: "ch5-s3", text: "Catch the bottle with Ruto's Letter in Zora's Fountain and show it to King Zora." },
      { id: "ch5-s4", text: "Offer a fish to Jabu-Jabu, get swallowed, and find Princess Ruto inside." },
      { id: "ch5-s5", text: "Carry Ruto through the belly, drop her onto the switch, and recover the Boomerang." },
      { id: "ch5-s6", text: "Use the Boomerang on switches, tails, and Shaboms as you raise and lower the water." },
      { id: "ch5-s7", text: "Defeat Big Octo, then stun Barinade with the Boomerang and slash the core." },
      { id: "ch5-s8", text: "Take the Heart Container and receive the Zora's Sapphire from Ruto." },
    ],
  },
  {
    id: "ch6",
    number: 6,
    era: "Child",
    title: "Temple of Time & Becoming Adult Link",
    summary: "Ocarina of Time, Song of Time, Master Sword",
    steps: [
      { id: "ch6-s1", text: "Return to Hyrule Castle Market and watch Zelda flee with Impa." },
      { id: "ch6-s2", text: "Recover the Ocarina of Time from the castle moat and learn the Song of Time from Zelda's vision." },
      { id: "ch6-s3", text: "Enter the Temple of Time, place the three Spiritual Stones, and play the Song of Time." },
      { id: "ch6-s4", text: "Draw the Master Sword and awaken seven years later as Adult Link." },
      { id: "ch6-s5", text: "Speak with Rauru in the Chamber of Sages and receive the Light Medallion." },
    ],
  },
  {
    id: "ch7",
    number: 7,
    era: "Adult",
    title: "Hookshot, Epona & Sacred Forest Meadow",
    summary: "Dampé's race, Lost Woods path to the meadow",
    steps: [
      { id: "ch7-s1", text: "Leave the Temple of Time, see ruined Castle Town, and speak with Sheik." },
      { id: "ch7-s2", text: "Go to Kakariko Graveyard, enter Dampé's grave, and win the Hookshot after the race." },
      { id: "ch7-s3", text: "Use the Hookshot on the graveyard tomb for the Sun's Song if you have not learned it." },
      { id: "ch7-s4", text: "Visit Lon Lon Ranch, learn Epona's Song from Malon if needed, and win Epona from Ingo." },
      { id: "ch7-s5", text: "Enter Lost Woods and follow the meadow path: Right, Left, Right, Left, Straight, Left, Right." },
      { id: "ch7-s6", text: "Hookshot the meadow ledge, meet Sheik, and learn the Minuet of Forest." },
    ],
  },
  {
    id: "ch8",
    number: 8,
    era: "Adult",
    title: "Forest Temple",
    summary: "Fairy Bow, twisted hallway, 4 Poe Sisters, Phantom Ganon",
    steps: [
      { id: "ch8-s1", text: "Play the Minuet of Forest or walk the meadow, then enter the Forest Temple." },
      { id: "ch8-s2", text: "Climb the entrance vines, defeat the Wolfos, and take the first Small Key." },
      { id: "ch8-s3", text: "Solve the courtyard well and block puzzles, then enter the twisted hallway." },
      { id: "ch8-s4", text: "Straighten the twisted hallway by hitting the eye switch, then recover the Fairy Bow." },
      { id: "ch8-s5", text: "Shoot the paintings and courtyard eyes, then hunt the four Poe Sisters: Joelle, Beth, Amy, and Meg." },
      { id: "ch8-s6", text: "After the Poe fight, take the Boss Key from the chest that appears." },
      {
        id: "ch8-s7",
        text: "Fight Phantom Ganon: return his energy-ball volley, then shoot him when he comes out of the real painting.",
        note: "Watch the painting cue. The real Phantom Ganon is the rider who does not turn around at the last moment.",
      },
      { id: "ch8-s8", text: "Take the Heart Container and receive the Forest Medallion from Saria." },
    ],
  },
  {
    id: "ch9",
    number: 9,
    era: "Adult",
    title: "Fire Temple",
    summary: "Goron Tunic, Megaton Hammer, freeing Gorons, Volvagia",
    steps: [
      { id: "ch9-s1", text: "Climb Death Mountain, enter the crater, and learn the Bolero of Fire from Sheik." },
      { id: "ch9-s2", text: "Buy or obtain a Goron Tunic, then enter the Fire Temple." },
      { id: "ch9-s3", text: "Free the imprisoned Gorons and collect Small Keys from their cells." },
      { id: "ch9-s4", text: "Cross the boulder maze, recover the Megaton Hammer, and smash the face blocks." },
      { id: "ch9-s5", text: "Use the hammer on rusted switches and statues as you climb toward the Boss Key." },
      { id: "ch9-s6", text: "Fight Volvagia: hammer the head when it emerges, then slash until it falls." },
      { id: "ch9-s7", text: "Take the Heart Container and receive the Fire Medallion from Darunia." },
    ],
  },
  {
    id: "ch10",
    number: 10,
    era: "Adult",
    title: "Ice Cavern",
    summary: "Blue Fire, Iron Boots, Serenade of Water",
    steps: [
      { id: "ch10-s1", text: "Play Zelda's Lullaby for King Zora if needed and enter the frozen Zora's Fountain." },
      { id: "ch10-s2", text: "Enter the Ice Cavern and collect Blue Fire in a bottle to melt red ice." },
      { id: "ch10-s3", text: "Cross the spinning-blade room and solve the ice-block puzzle for the Compass path." },
      { id: "ch10-s4", text: "Open the final chamber and take the Iron Boots from the chest." },
      { id: "ch10-s5", text: "Leave through the blue warp, meet Sheik at Lake Hylia, and learn the Serenade of Water." },
      { id: "ch10-s6", text: "Use the Iron Boots to enter the Water Temple under the lake." },
    ],
  },
  {
    id: "ch11",
    number: 11,
    era: "Adult",
    title: "Water Temple",
    summary: "Switch 2 remake: 4 Small Keys, lattice grates, Dark Link, Longshot, Morpha",
    steps: [
      {
        id: "ch11-s1",
        text: "Enter the Water Temple and collect 4 Small Keys for the 4 locked doors.",
        note: "Switch 2 remake: lattice grates replace several solid walls, so you can see and shoot through more of the temple.",
      },
      { id: "ch11-s2", text: "Raise and lower the water with Zelda's Lullaby at the three Triforce emblems." },
      {
        id: "ch11-s3",
        text: "Explore the central pagoda. The remake removes the old floating-block Small Key, so follow the new key route instead.",
      },
      { id: "ch11-s4", text: "Use the Iron Boots and Hookshot to reach the river of whirlpools after the locked doors." },
      { id: "ch11-s5", text: "Defeat Dark Link in the misty island room. Avoid Z-targeting if his counters punish lock-on." },
      { id: "ch11-s6", text: "Take the Longshot from the chest beyond Dark Link." },
      { id: "ch11-s7", text: "Longshot the remaining high targets, recover the Boss Key, and enter Morpha's chamber." },
      { id: "ch11-s8", text: "Hook the nucleus out of the water with the Longshot and slash Morpha until it falls." },
      { id: "ch11-s9", text: "Take the Heart Container. Morpha's defeat unfreezes Zora's Domain. Receive the Water Medallion from Ruto." },
    ],
  },
  {
    id: "ch12",
    number: 12,
    era: "Adult",
    title: "Bottom of the Well",
    summary: "Switch 2 remake: Lenses of Truth on D-Pad Up",
    steps: [
      { id: "ch12-s1", text: "Return to the Child era if needed, play the Song of Storms in the Kakariko windmill, and drain the well." },
      { id: "ch12-s2", text: "Drop into the Bottom of the Well and work through the invisible pits with care." },
      {
        id: "ch12-s3",
        text: "Recover the Lenses of Truth. In the remake they sit in the Accessory slot: toggle them with D-Pad Up. They drain magic while active.",
      },
      { id: "ch12-s4", text: "Use the Lenses to find hidden paths, false walls, and the remaining well treasures." },
      { id: "ch12-s5", text: "Leave the well and return to Adult Link when you are ready for the Shadow Temple." },
    ],
  },
  {
    id: "ch13",
    number: 13,
    era: "Adult",
    title: "Shadow Temple",
    summary: "Hover Boots, 5 Small Keys, dock bridge, Bongo Bongo",
    steps: [
      { id: "ch13-s1", text: "After the Kakariko village events, follow Sheik and learn the Nocturne of Shadow." },
      { id: "ch13-s2", text: "Enter the Shadow Temple behind the graveyard and use the Lenses of Truth on invisible hazards." },
      {
        id: "ch13-s3",
        text: "Collect the 5 Small Keys as you clear the guillotine halls, statue rooms, and hidden platforms.",
      },
      {
        id: "ch13-s4",
        text: "Take the Hover Boots. In the remake, toggle footwear with D-Pad Down.",
      },
      {
        id: "ch13-s5",
        text: "Bomb the dock tower so it falls into a bridge, then cross toward the ship.",
      },
      {
        id: "ch13-s6",
        text: "Use the swirling-straw Scarecrow Spot west of the ship dock, then Longshot to Pierre if you taught him your song.",
      },
      { id: "ch13-s7", text: "Ride the ferry, recover the Boss Key, and enter Bongo Bongo's drum arena." },
      { id: "ch13-s8", text: "Stun Bongo Bongo's hands, shoot the eye with the bow, and slash until the boss falls." },
      { id: "ch13-s9", text: "Take the Heart Container and receive the Shadow Medallion from Impa." },
    ],
  },
  {
    id: "ch14",
    number: 14,
    era: "Adult",
    title: "Gerudo Fortress & Mirage Desert",
    summary: "4 carpenters, Gerudo Pass, Mirage Desert crossing",
    steps: [
      { id: "ch14-s1", text: "Cross Gerudo Valley, enter the fortress, and get captured or sneak inside." },
      {
        id: "ch14-s2",
        text: "Rescue all 4 carpenters from their cells. Freeing them earns the Gerudo Pass.",
      },
      { id: "ch14-s3", text: "Use the Gerudo Pass to move freely through the fortress and reach the desert gate." },
      {
        id: "ch14-s4",
        text: "Cross the Mirage Desert with the Longshot, Lenses of Truth, and the Poe Guide to reach Evil Desert Colossus.",
        note: "Follow the Poe after the stone building. The Lenses reveal the guide when the path vanishes.",
      },
      { id: "ch14-s5", text: "Meet Sheik at the colossus and learn the Requiem of Spirit." },
    ],
  },
  {
    id: "ch15",
    number: 15,
    era: "Adult",
    title: "Spirit Temple",
    summary: "Child and Adult halves, Silver Gauntlets, Mirror Shield, Twinrova",
    steps: [
      { id: "ch15-s1", text: "Enter the Spirit Temple as Adult Link, then return as Child Link for the west wing." },
      { id: "ch15-s2", text: "As a child, crawl the small passages, solve the silver-boulder rooms, and reach the Silver Gauntlets." },
      { id: "ch15-s3", text: "Take the Silver Gauntlets, leave the child wing, and return as Adult Link." },
      {
        id: "ch15-s4",
        text: "As an adult, lift the large silver blocks, recover the Mirror Shield, and aim its reflected light with the camera.",
      },
      {
        id: "ch15-s5",
        text: "Fight the Iron Knuckles. Hold ZL to block their axe swings, then punish the recovery.",
      },
      { id: "ch15-s6", text: "Collect the Boss Key and enter the Twinrova arena." },
      { id: "ch15-s7", text: "Absorb Koume and Kotake's fire and ice blasts with the Mirror Shield, then fire the charged shot at the opposite sister." },
      { id: "ch15-s8", text: "After they fuse, absorb one element and blast Twinrova with the other until they fall." },
      { id: "ch15-s9", text: "Take the Heart Container and receive the Spirit Medallion from Nabooru." },
    ],
  },
  {
    id: "ch16",
    number: 16,
    era: "Adult",
    title: "Ganondorf's Castle",
    summary: "Trials, Golden Gauntlets, remake Elevator, Boss Key",
    steps: [
      {
        id: "ch16-s1",
        text: "After all 5 adult temples, return to the Temple of Time, meet Zelda, and receive the Light Arrows.",
      },
      { id: "ch16-s2", text: "Cross the ruined castle grounds. Golden Gauntlets are required later for the Double Defense fairy." },
      {
        id: "ch16-s3",
        text: "Clear the Shadow Trial first. Take the Golden Gauntlets and the interior Monolith beside the chest.",
        note: "Gilded Monoliths block the Fire and Light doors until you move the matching statues.",
      },
      {
        id: "ch16-s4",
        text: "Fire Trial: throw the interior Monolith at the stalactite to open the path.",
      },
      {
        id: "ch16-s5",
        text: "Spirit Trial: send a Bombchu through the gap above the metal bars.",
      },
      { id: "ch16-s6", text: "Water Trial: use Blue Fire on the red ice and finish the ice puzzle." },
      { id: "ch16-s7", text: "Forest Trial: light the correct torches and follow the false-wall path." },
      { id: "ch16-s8", text: "Light Trial: use the Light Arrows and the golden gauntlet blocks to finish the last barrier." },
      {
        id: "ch16-s9",
        text: "Ride the new central Elevator in the remake up into the tower.",
      },
      { id: "ch16-s10", text: "Climb the tower gauntlets: Dinolfos, Stalfos, then the Iron Knuckles. Take the Boss Key." },
    ],
  },
  {
    id: "ch17",
    number: 17,
    era: "Adult",
    title: "Final Boss: Ganondorf, Tower Escape & 3-Phase Ganon",
    summary: "Switch 2 remake Ganondorf fight and three Ganon phases",
    steps: [
      {
        id: "ch17-s1",
        text: "Fight Ganondorf with the Master Sword. He resists Biggoron's Sword.",
      },
      {
        id: "ch17-s2",
        text: "Stay on the outer ring. Dodge the new 4-corner dark projectile ground pound.",
      },
      {
        id: "ch17-s3",
        text: "Volley a single orb, or Spin Attack a multi-orb spread. Hit him with a Light Arrow when he is stunned.",
      },
      { id: "ch17-s4", text: "Longshot or jump to the center platform and slash Ganondorf until the phase ends." },
      { id: "ch17-s5", text: "Escape the collapsing tower with Zelda. Kill the Stalfos when flames trap her." },
      {
        id: "ch17-s6",
        text: "Ganon Phase 1: the Master Sword is knocked away. Hit the glowing tail with Biggoron's Sword or the Megaton Hammer. A Light Arrow to the face stuns him. Smash stone pillars for drops. Zelda then returns the Master Sword.",
      },
      {
        id: "ch17-s7",
        text: "Ganon Phase 2: dodge the red glowing lightning patches. Break the pink weak spots on both forearms with Light Arrows (ZL lock-on) or the Master Sword.",
      },
      {
        id: "ch17-s8",
        text: "Ganon Phase 3: survive the overdrive until Zelda exposes the forehead eye. Shoot a Light Arrow into the eye, then deliver the Master Sword finishing blow.",
      },
    ],
  },
];

export const WALKTHROUGH_STEP_IDS = WALKTHROUGH.flatMap((chapter) => chapter.steps.map((step) => step.id));
