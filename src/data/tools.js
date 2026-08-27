/**
 * WikiSuck - Interactive Tools & Companions Directory
 */

export const TOOLS = [
  {
    id: 'tool_catan_timer',
    title: 'OmniBoard Turn Timer & Dice Foundry',
    game: 'Catan & Board Games',
    category: 'Tabletop Utility',
    icon: '🎲',
    badge: 'Live Interactive',
    badgeColor: 'badge-cyan',
    description: 'Customizable turn countdown timer with audio alerts, 2d6 dice physics rolling simulator, and victory point scorecard.',
    toolType: 'native',
    componentKey: 'board_game_timer',
    actionText: 'Launch Tabletop Workbench'
  },
  {
    id: 'tool_alchemy_matrix',
    title: 'Universal Alchemy & Crafting Combiner',
    game: 'Universal / Survival & RPG',
    category: 'Crafting Engine',
    icon: '⚗️',
    badge: 'Interactive Solver',
    badgeColor: 'badge-steampunk',
    description: 'Mix raw reagents, calculate profit margins, simulate compounding multipliers, and solve reverse recipe formulas.',
    toolType: 'native',
    componentKey: 'recipe_matrix',
    actionText: 'Open Alchemy Station'
  },
  {
    id: 'tool_raid_tachometer',
    title: 'Nixie Multi-Raid & Respawn Tachometer',
    game: 'WoW, OSRS & MMOs',
    category: 'Timer / Alert',
    icon: '⏱️',
    badge: 'Nixie Audio',
    badgeColor: 'badge-emerald',
    description: 'Simultaneous countdown gauges for boss spawns, herb cycles, weekly server resets, and daily loot cooldowns.',
    toolType: 'native',
    componentKey: 'raid_tachometer',
    actionText: 'Engage Tachometer'
  },
  {
    id: 'tool_drop_forge',
    title: 'Loot Probability & RNG Streak Forge',
    game: 'OSRS, Terraria, MMOs',
    category: 'Probability / Math',
    icon: '💎',
    badge: 'RNG Simulator',
    badgeColor: 'badge-cyan',
    description: 'Calculate real drop chances: "How many kills until 90% chance?", binomial distribution curves, and bad-luck protection simulator.',
    toolType: 'native',
    componentKey: 'drop_calculator',
    actionText: 'Simulate Drop Odds'
  },
  {
    id: 'tool_schedule1_companion',
    title: 'Schedule 1 Street Lab Companion',
    game: 'Schedule 1',
    category: 'External Hosted Station',
    icon: '🧪',
    badge: 'Full Embedded App',
    badgeColor: 'badge-steampunk',
    description: 'The definitive mixing station, GPS map with POI finder, and recipe book for Schedule 1.',
    toolType: 'sandbox',
    embedUrl: 'https://schedule1-companion.codelogiic.workers.dev/',
    actionText: 'Launch Street Lab Hub'
  },
  {
    id: 'tool_omniscores_timer',
    title: 'OmniScores Web Timer',
    game: 'Board Games & Catan',
    category: 'External Hosted Tool',
    icon: '⏳',
    badge: 'Hosted Tool',
    badgeColor: 'badge-cyan',
    description: 'Fast, standalone turn management and game timer companion hosted at timer.omniscores.cc.',
    toolType: 'sandbox',
    embedUrl: 'https://timer.omniscores.cc/',
    actionText: 'Open OmniScores Timer'
  }
];
