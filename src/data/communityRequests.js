/**
 * WikiSuck - Public Community Suggestion Board Database
 * Simple upvote-only ranking system for requesting next game companions
 */

export const INITIAL_REQUESTS = [
  {
    id: 'req_poe2',
    title: 'Path of Exile 2 - Gem & Passive Tree Crafting Matrix',
    game: 'Path of Exile 2',
    category: 'ARPG',
    description: 'Instant skill link calculator, spirit reservation budgeter, and vendor recipe lookup without 50 ads.',
    requestedBy: 'ExileArtificer',
    upvotes: 42,
    createdAt: Date.now() - 86400000 * 4,
    status: 'voting'
  },
  {
    id: 'req_mhw',
    title: 'Monster Hunter Wilds - Dynamic Monster Weakness & Hitbox Cheatsheet',
    game: 'Monster Hunter Wilds',
    category: 'Action RPG',
    description: 'Quick-switch elemental vulnerability charts, breakable part carve percentages, and meal buff builder.',
    requestedBy: 'HuntingHornMain',
    upvotes: 38,
    createdAt: Date.now() - 86400000 * 3,
    status: 'in_dev'
  },
  {
    id: 'req_stardew',
    title: 'Stardew Valley - Seasonal Crop Profit & Keg vs Preserve ROI Calculator',
    game: 'Stardew Valley',
    category: 'Farming / Sim',
    description: 'Gold-per-day breakdown for spring/summer/fall crops, greenhouse layout visualizer, and fish schedule.',
    requestedBy: 'PelicanFarmer',
    upvotes: 31,
    createdAt: Date.now() - 86400000 * 2,
    status: 'voting'
  },
  {
    id: 'req_elden_ring',
    title: 'Elden Ring - Seamless Boss Weakness & Quest Step Checklist',
    game: 'Elden Ring',
    category: 'Souls / Action RPG',
    description: 'Zero spoiler quest step tracker, weapon scaling calculator, and poise break threshold table.',
    requestedBy: 'TarnishedTinkerer',
    upvotes: 27,
    createdAt: Date.now() - 86400000 * 5,
    status: 'voting'
  },
  {
    id: 'req_factorio',
    title: 'Factorio - Belt Throughput & Ratio Assembler Calculator',
    game: 'Factorio',
    category: 'Automation / Sim',
    description: 'Insert target items/sec and get exact factory ratios, belt saturation counts, and power demands.',
    requestedBy: 'FactoryMustGrow',
    upvotes: 24,
    createdAt: Date.now() - 86400000 * 1,
    status: 'voting'
  }
];
