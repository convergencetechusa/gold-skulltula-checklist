export type GuideItem = {
  id: string;
  text: string;
  note?: string;
};

export type GuideSection = {
  id: string;
  title: string;
  intro: string;
  items: GuideItem[];
};

export const SIDE_QUESTS: GuideSection[] = [
  {
    id: "ice-arrows",
    title: "Gerudo Proving Grounds & Ice Arrows",
    intro:
      "Switch 2 remake: the proving-grounds gate sits outside the fortress on the southeast path toward the Horseback Archery Range.",
    items: [
      { id: "ice-1", text: "Earn the Gerudo Pass by rescuing the four carpenters." },
      { id: "ice-2", text: "Find the relocated gate on the southeast path toward the Horseback Archery Range." },
      { id: "ice-3", text: "Pay 30 Rupees to enter with the Gerudo Pass." },
      {
        id: "ice-4",
        text: "Follow the left-hand locked-door maze and collect 7 Small Keys.",
        note: "Right after the first left door, use the Lenses of Truth for the hidden ceiling key.",
      },
      {
        id: "ice-5",
        text: "Finish the proving grounds and take the Ice Arrows. There are no Skulltulas or Heart Pieces inside.",
      },
    ],
  },
  {
    id: "biggoron",
    title: "Biggoron's Sword Trading Sequence",
    intro:
      "Adult trade chain. Do not use warp songs on the timed legs. The remake Claim Check is now the Biggoron Receipt.",
    items: [
      { id: "bg-1", text: "1. As Adult Link, take the Pocket Egg from the Cucco lady in Kakariko at night." },
      { id: "bg-2", text: "2. Wait until morning. The Pocket Egg hatches into the Pocket Cucco." },
      { id: "bg-3", text: "3. Wake the sleeping man in the Kakariko house with the Pocket Cucco and receive Cojiro." },
      { id: "bg-4", text: "4. Give Cojiro to the man in the Lost Woods near the bridge and receive the Odd Mushroom." },
      {
        id: "bg-5",
        text: "5. Take the Odd Mushroom to the Kakariko potion shop within 4 minutes. No warp songs on this timed leg.",
      },
      { id: "bg-6", text: "6. Return to the Lost Woods girl and trade the Odd Potion for the Poacher's Saw." },
      { id: "bg-7", text: "7. Give the Poacher's Saw to the carpenter boss in Gerudo Valley for the Broken Goron's Sword." },
      { id: "bg-8", text: "8. Give the Broken Goron's Sword to Biggoron on Death Mountain and receive the Prescription." },
      { id: "bg-9", text: "9. Give the Prescription to King Zora and receive the Eyeball Frog." },
      {
        id: "bg-10",
        text: "10. Take the Eyeball Frog to the Lake Hylia scientist within about 2:30. No warp songs on this timed leg.",
      },
      {
        id: "bg-11",
        text: "11. Take the Eye Drops back to Biggoron within about 3:30. No warp songs on this timed leg.",
      },
      { id: "bg-12", text: "12. Receive the Biggoron Receipt (Claim Check on N64)." },
      { id: "bg-13", text: "13. Wait until the sword is ready, then claim Biggoron's Sword." },
    ],
  },
  {
    id: "bottles",
    title: "All 5 Empty Bottles",
    intro: "Four bottles as Child Link, including the new remake Castle Town Potion Shop errand, plus one as Adult Link.",
    items: [
      {
        id: "bt-1",
        text: "Child: complete the new Castle Town Potion Shop bug errand and receive a bottle.",
      },
      { id: "bt-2", text: "Child: win Talon's Cucco game at Lon Lon Ranch and receive a bottle of Lon Lon Milk." },
      { id: "bt-3", text: "Child: return the 7 Cuccos in Kakariko Village and receive a bottle." },
      { id: "bt-4", text: "Child: deliver Ruto's Letter from Lake Hylia to King Zora and receive a bottle." },
      {
        id: "bt-5",
        text: "Adult: catch Big Poes for the Ghost Shop. 500 points (5 Big Poes) earns the 5th bottle. The N64 requirement was 10.",
      },
    ],
  },
  {
    id: "fairies",
    title: "All 6 Great Fairy Fountains",
    intro: "1,175 Rupees total across the six fountains.",
    items: [
      { id: "gf-1", text: "Death Mountain Summit — 25 Rupees: Din's Fire and the magic meter." },
      { id: "gf-2", text: "Hyrule Castle — 50 Rupees: Spin Attack upgrade." },
      { id: "gf-3", text: "Zora's Fountain — 100 Rupees: Farore's Wind." },
      { id: "gf-4", text: "Death Mountain Crater — 200 Rupees: Double Magic." },
      { id: "gf-5", text: "Evil Desert Colossus — 300 Rupees: Nayru's Love." },
      {
        id: "gf-6",
        text: "Outside Ganondorf's Castle — 500 Rupees: Double Defense. Requires the Golden Gauntlets.",
      },
    ],
  },
  {
    id: "capacity",
    title: "Capacity Upgrades",
    intro: "Bomb Bags, Quivers, Seed / Stick / Nut bags, and wallets.",
    items: [
      {
        id: "cap-1",
        text: "Bomb Bag 20 → 30 (Child): stop the rolling Goron in Goron City by the wooden sign inside the covered tunnel.",
      },
      {
        id: "cap-2",
        text: "Bomb Bag 30 → 40 (Child): Bombchu Bowling Alley round 2. Guaranteed in the remake, 10 Rupees per game.",
      },
      { id: "cap-3", text: "Quiver 30 → 40: Kakariko Shooting Gallery as Adult Link." },
      {
        id: "cap-4",
        text: "Quiver 40 → 50: Horseback Archery Range, 1,400 points in the remake. 750 points still awards a Piece of Heart.",
      },
      { id: "cap-5", text: "Deku Seed Bullet Bag upgrades: Lost Woods target games as Child Link." },
      { id: "cap-6", text: "Deku Stick capacity upgrades: Business Scrub in the Lost Woods." },
      { id: "cap-7", text: "Deku Nut capacity upgrades: Business Scrub trades." },
      { id: "cap-8", text: "10 Gold Skulltulas: Adult's Wallet, holds 500 Rupees." },
      { id: "cap-9", text: "20 Gold Skulltulas: Echo Gem, signals nearby Gold Skulltulas." },
      { id: "cap-10", text: "30 Gold Skulltulas: Giant's Wallet, holds 1,000 Rupees." },
      { id: "cap-11", text: "40 Gold Skulltulas: 20 Bombchus." },
      { id: "cap-12", text: "50 Gold Skulltulas: Piece of Heart." },
      { id: "cap-13", text: "100 Gold Skulltulas: 200 Rupees on every later visit." },
    ],
  },
  {
    id: "farming",
    title: "Rupee Farming, Bombchus & Big Poes",
    intro: "Repeatable rupee sources, Bombchu stock, and the Big Poe hunt.",
    items: [
      {
        id: "farm-1",
        text: "Gold Rupees (200 each): Adult Lost Woods, 3 hostile Skull Kids. One left clearing by the stump, two in the right clearing. Rush with Biggoron's Sword, no lock-on, 3 hits.",
      },
      { id: "farm-2", text: "Sell Blue Fire to the Kakariko Buyer for 40 Rupees per bottle." },
      { id: "farm-3", text: "Sell Bugs to the Kakariko Buyer for 20 Rupees per bottle." },
      {
        id: "farm-4",
        text: "Bombchus, max 50: Carpet Merchant in the Mirage Desert as Adult Link. Hover Boots and Hookshot. 10 for 90 Rupees in the remake.",
      },
      { id: "farm-5", text: "Bombchus: Bombchu Bowling Alley as Child Link, 10 Rupees per game." },
      { id: "farm-6", text: "Bombchus: Bombchu Shop in the market, Child era, night only." },
      { id: "farm-7", text: "Bombchus: 40 Gold Skulltulas award 20 free Bombchus." },
      {
        id: "farm-8",
        text: "Big Poes: 10 in Adult Hyrule Field. Ride Epona, jump the purple lantern obstacles, hit each Poe with 2 arrows, and bottle the golden spirit.",
      },
      {
        id: "farm-9",
        text: "Ghost Shop in ruined Castle Town: 30 Rupees + 100 points per Big Poe. 500 points = 5th Bottle. 1,000 points = Gold Rupee.",
      },
    ],
  },
  {
    id: "songs",
    title: "Ocarina Songs Quick Reference",
    intro: "All 12 songs: 6 regular songs and 6 warp songs.",
    items: [
      { id: "song-1", text: "Zelda's Lullaby — learned from Impa after meeting Zelda. Opens royal doors, gossip stones, and Triforce marks." },
      { id: "song-2", text: "Epona's Song — learned from Malon at Lon Lon Ranch. Calls Epona and talks to cows." },
      { id: "song-3", text: "Saria's Song — learned from Saria in Sacred Forest Meadow. Talks to Saria and opens Darunia's friendship." },
      { id: "song-4", text: "Song of Time — learned from Zelda's vision after recovering the Ocarina of Time. Opens the Door of Time and moves Time Blocks." },
      { id: "song-5", text: "Song of Storms — learned from the windmill man in Kakariko. Plays storms and opens storm grottos." },
      { id: "song-6", text: "Sun's Song — learned in the Royal Family Tomb. Swaps day and night and freezes ReDeads." },
      { id: "song-7", text: "Minuet of Forest — warp song from Sheik in Sacred Forest Meadow." },
      { id: "song-8", text: "Bolero of Fire — warp song from Sheik in Death Mountain Crater." },
      { id: "song-9", text: "Serenade of Water — warp song from Sheik at Lake Hylia after the Ice Cavern." },
      { id: "song-10", text: "Requiem of Spirit — warp song from Sheik at the Desert Colossus." },
      { id: "song-11", text: "Nocturne of Shadow — warp song from Sheik in Kakariko after the village disaster." },
      { id: "song-12", text: "Prelude of Light — warp song from Sheik in the Temple of Time after the Forest Temple." },
    ],
  },
];

export const SIDE_QUEST_ITEM_IDS = SIDE_QUESTS.flatMap((section) => section.items.map((item) => item.id));
