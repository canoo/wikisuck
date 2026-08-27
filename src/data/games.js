/**
 * WikiSuck - Zero-Bloat Game Codex Database
 * Verified initial launch games: Schedule 1, Catan, Minecraft, Terraria, RuneScape, WoW
 */

export const GAMES = [
  {
    id: 'schedule1',
    title: 'Schedule 1',
    category: 'Simulation / Strategy',
    icon: '🧪',
    badge: 'Flagship Lab',
    badgeColor: 'badge-steampunk',
    bannerGradient: 'from-amber-950/60 to-slate-900',
    description: 'Street Lab Mixing Station, GPS map locator, customer order book, and drug profit multiplier reverse solver.',
    hasExternalCompanion: true,
    companionUrl: 'https://schedule1-companion.codelogiic.workers.dev/',
    quickStats: [
      { label: 'Top God Mix', value: 'The Colossus' },
      { label: 'Max Multiplier', value: '4.8x' },
      { label: 'Map POIs', value: '48+ Locations' }
    ],
    cheatsheet: {
      title: 'Schedule 1 Street Lab Cheatsheet',
      sections: [
        {
          heading: 'High Profit Multipliers',
          items: [
            { name: 'The Colossus', detail: 'Banana + Cuke + Gasoline + Iodine (Max Value $4,850/bag)' },
            { name: 'Hyper Rush', detail: 'Chili Powder + Battery Acid + Motor Oil (+280% Speed Multiplier)' },
            { name: 'Ghost Dream', detail: 'Flu Medicine + Acetone + Paracetamol (Silent Ninja Effect)' }
          ]
        },
        {
          heading: 'Dealer Zone Payouts',
          items: [
            { name: 'Hyland Point North', detail: 'Base $150/g • Premium markup 1.4x' },
            { name: 'Industrial Docks', detail: 'High volume bulk orders • Fast turnaround' },
            { name: 'Downtown District', detail: 'High police density • 2.1x VIP markup' }
          ]
        }
      ]
    }
  },
  {
    id: 'catan',
    title: 'Catan & Board Games',
    category: 'Tabletop / Board Game',
    icon: '🎲',
    badge: 'Companion Ready',
    badgeColor: 'badge-cyan',
    bannerGradient: 'from-orange-950/60 to-slate-900',
    description: 'Turn countdown timer, 2d6 dice distribution simulator, victory point tracker, and 4:1 / 3:1 / 2:1 resource trade calculator.',
    hasExternalCompanion: true,
    companionUrl: 'https://timer.omniscores.cc/',
    quickStats: [
      { label: 'Turn Timer', value: 'Custom 30-180s' },
      { label: 'Target VP', value: '10 Points' },
      { label: 'Highest Probability', value: 'Roll 6 & 8 (13.9%)' }
    ],
    cheatsheet: {
      title: 'Catan Quick Rules & Probability Matrix',
      sections: [
        {
          heading: 'Building Costs',
          items: [
            { name: 'Road', detail: '1 Brick + 1 Wood' },
            { name: 'Settlement', detail: '1 Brick + 1 Wood + 1 Wheat + 1 Sheep (1 VP)' },
            { name: 'City (Upgrade)', detail: '3 Ore + 2 Wheat (2 VP, produces 2x resources)' },
            { name: 'Development Card', detail: '1 Ore + 1 Wheat + 1 Sheep' }
          ]
        },
        {
          heading: '2d6 Probability Odds',
          items: [
            { name: 'Roll 7 (Robber)', detail: '6/36 ways (16.67%) - Discard half if > 7 cards' },
            { name: 'Roll 6 & 8 (Red Dots)', detail: '5/36 ways each (13.89% each) - Prime settlement spots' },
            { name: 'Roll 5 & 9', detail: '4/36 ways each (11.11% each)' },
            { name: 'Roll 2 & 12', detail: '1/36 way each (2.78% each)' }
          ]
        }
      ]
    }
  },
  {
    id: 'minecraft',
    title: 'Minecraft',
    category: 'Survival / Sandbox',
    icon: '⛏️',
    badge: 'Essential Toolkit',
    badgeColor: 'badge-emerald',
    bannerGradient: 'from-emerald-950/60 to-slate-900',
    description: 'Instant potion brewing tree, nether portal coordinate calculator (8:1 ratio), beacon pyramids, and villager trading tiers.',
    quickStats: [
      { label: 'Nether Ratio', value: '1 Nether = 8 Overworld' },
      { label: 'Full Beacon', value: '164 Iron/Gold/Diamond' },
      { label: 'Max Enchant', value: '30 Levels' }
    ],
    cheatsheet: {
      title: 'Minecraft Essential Brewing & Nether Matrix',
      sections: [
        {
          heading: 'Potion Brewing Flowchart (Base: Awkward Potion = Water + Nether Wart)',
          items: [
            { name: 'Speed II (1:30)', detail: 'Sugar &rarr; Redstone (Extend) or Glowstone (Tier II)' },
            { name: 'Fire Resistance (8:00)', detail: 'Magma Cream &rarr; Redstone' },
            { name: 'Strength II (1:30)', detail: 'Blaze Powder &rarr; Glowstone Dust' },
            { name: 'Invisibility (8:00)', detail: 'Night Vision (Golden Carrot) &rarr; Fermented Spider Eye &rarr; Redstone' }
          ]
        },
        {
          heading: 'Coordinate Shortcuts',
          items: [
            { name: 'Overworld to Nether', detail: 'Divide Overworld X and Z by 8. (Y remains unchanged)' },
            { name: 'Nether to Overworld', detail: 'Multiply Nether X and Z by 8.' }
          ]
        }
      ]
    }
  },
  {
    id: 'terraria',
    title: 'Terraria',
    category: 'Action / Sandbox RPG',
    icon: '🗡️',
    badge: 'Boss Progression',
    badgeColor: 'badge-steampunk',
    bannerGradient: 'from-purple-950/60 to-slate-900',
    description: 'Boss summon requirements, potion alchemy matrix, NPC happiness biome pairings, and Hardmode wing tier rankings.',
    quickStats: [
      { label: 'Pre-Hardmode Bosses', value: '7 Bosses' },
      { label: 'Hardmode Bosses', value: '11 Bosses' },
      { label: 'Best Pre-HM Armor', value: 'Molten / Necro' }
    ],
    cheatsheet: {
      title: 'Terraria Boss Progression & Essential Potions',
      sections: [
        {
          heading: 'Standard Boss Progression Order',
          items: [
            { name: '1. Eye of Cthulhu', detail: 'Summon: Suspicious Looking Eye (6 Lens at Demon Altar)' },
            { name: '2. Eater of Worlds / Brain', detail: 'Break 3 Shadow Orbs / Crimson Hearts with hammer' },
            { name: '3. Skeletron', detail: 'Talk to Old Man at Dungeon entrance at Night' },
            { name: '4. Wall of Flesh (Hardmode Gate)', detail: 'Throw Guide Voodoo Doll into Underworld lava' }
          ]
        },
        {
          heading: 'Combat Potion Recipes',
          items: [
            { name: 'Ironskin Potion (+8 Def)', detail: 'Bottled Water + Daybloom + Iron/Lead Ore' },
            { name: 'Regeneration Potion', detail: 'Bottled Water + Daybloom + Mushroom' },
            { name: 'Endurance Potion (10% Dmg Reduc)', detail: 'Bottled Water + Armored Cavefish + Blinkroot' }
          ]
        }
      ]
    }
  },
  {
    id: 'runescape',
    title: 'RuneScape / OSRS',
    category: 'MMORPG',
    icon: '⚔️',
    badge: 'Efficiency Matrix',
    badgeColor: 'badge-cyan',
    bannerGradient: 'from-amber-950/60 to-slate-900',
    description: 'High Alchemy profit margins, herb run timers (80m growth cycle), birdhouse runs, and combat level calculator.',
    quickStats: [
      { label: 'Herb Growth Cycle', value: '80 Minutes' },
      { label: 'Birdhouse Cycle', value: '50 Minutes' },
      { label: 'Max Combat Lvl', value: '126 / 138' }
    ],
    cheatsheet: {
      title: 'Old School RuneScape Utility Matrix',
      sections: [
        {
          heading: 'High Alchemy Profit Formula',
          items: [
            { name: 'Profit per Cast', detail: 'Item High Alch Value - (Item GE Buy Price + Nature Rune Cost)' },
            { name: 'Staple High Alch Items', detail: 'Rune 2h Sword, Green D\'hide Body, Air Battlestaff, Dragon Dagger' }
          ]
        },
        {
          heading: 'Farming & Patch Timers',
          items: [
            { name: 'Herbs (Ranarr / Snapdragon / Torstol)', detail: '4 stages × 20 mins = 80 mins total (Ultra-compost + Magic secateurs)' },
            { name: 'Fruit Trees (Papaya / Palm)', detail: '16 hours growth time' },
            { name: 'Birdhouses (Hunter XP)', detail: '50 minutes reset timer' }
          ]
        }
      ]
    }
  },
  {
    id: 'wow',
    title: 'World of Warcraft',
    category: 'MMORPG',
    icon: '🛡️',
    badge: 'Mythic+ & Raid',
    badgeColor: 'badge-emerald',
    bannerGradient: 'from-blue-950/60 to-slate-900',
    description: 'Weekly reset timers, Great Vault slot thresholds, Mythic+ keystones, dungeon affix rotations, and consumable checklists.',
    quickStats: [
      { label: 'NA Weekly Reset', value: 'Tuesday 15:00 UTC' },
      { label: 'EU Weekly Reset', value: 'Wednesday 07:00 UTC' },
      { label: 'Mythic+ Cap', value: '+10 (Max Vault)' }
    ],
    cheatsheet: {
      title: 'World of Warcraft Endgame Reference',
      sections: [
        {
          heading: 'Great Vault Thresholds',
          items: [
            { name: 'Dungeons (Mythic+)', detail: '1 / 4 / 8 Dungeons completed (highest key sets loot ilvl)' },
            { name: 'Raids', detail: '2 / 4 / 6 Raid bosses defeated on given difficulty' },
            { name: 'World / Delves', detail: '2 / 4 / 8 Delves or World Events' }
          ]
        },
        {
          heading: 'Raid Consumable Checklist',
          items: [
            { name: 'Flask / Phial', detail: '30 min - 1 hr persistent buff (persists through death)' },
            { name: 'Combat Potion', detail: '5 min cooldown (Pre-pot or Lust window burst)' },
            { name: 'Weapon Rune & Food', detail: '2 hour buff + Well Fed secondary stats' }
          ]
        }
      ]
    }
  }
];
