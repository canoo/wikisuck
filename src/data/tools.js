/**
 * WikiSuck - Interactive Tools & Companions Directory
 */

export const TOOLS = [
  {
    id: 'tool_catan_timer',
    title: 'OmniBoard Turn Timer & Dice Foundry',
    game: 'Catan & Board Games',
    targetGames: ['Catan', 'Tabletop', 'Board Games'],
    category: 'Tabletop Utility',
    icon: '🎲',
    badge: 'Live Interactive',
    badgeColor: 'badge-cyan',
    description: 'Designed for Catan and speed tabletop matches. Features countdown timer with custom alarm sounds, 2d6 Gaussian dice rolling simulator, and victory point scorecard.',
    toolType: 'native',
    componentKey: 'board_game_timer',
    actionText: 'Launch Tabletop Workbench'
  },
  {
    id: 'tool_alchemy_matrix',
    title: 'Universal Alchemy & Crafting Combiner',
    game: 'Minecraft, Terraria & Schedule 1',
    targetGames: ['Minecraft', 'Terraria', 'Schedule 1', 'RPGs'],
    category: 'Crafting Engine',
    icon: '⚗️',
    badge: 'Interactive Solver',
    badgeColor: 'badge-steampunk',
    description: 'Designed for Minecraft brewing flows, Terraria buff alchemy, and Schedule 1 compounding formulas. Mix raw reagents, calculate profit margins, and solve reverse recipes.',
    toolType: 'native',
    componentKey: 'recipe_matrix',
    actionText: 'Open Alchemy Station'
  },
  {
    id: 'tool_raid_tachometer',
    title: 'Nixie Multi-Raid & Respawn Tachometer',
    game: 'World of Warcraft, OSRS & MMOs',
    targetGames: ['WoW', 'RuneScape / OSRS', 'MMORPGs'],
    category: 'Timer / Alert',
    icon: '⏱️',
    badge: 'Nixie Audio',
    badgeColor: 'badge-emerald',
    description: 'Built for WoW weekly resets/Mythic+ keys and OSRS 80-minute herb cycles and birdhouse runs. Real-time multi-gauge ticking with Web Audio alarms.',
    toolType: 'native',
    componentKey: 'raid_tachometer',
    actionText: 'Engage Tachometer'
  },
  {
    id: 'tool_drop_forge',
    title: 'Loot Probability & RNG Streak Forge',
    game: 'OSRS, Terraria & WoW',
    targetGames: ['RuneScape / OSRS', 'Terraria', 'WoW', 'Monster Hunter'],
    category: 'Probability / Math',
    icon: '💎',
    badge: 'RNG Simulator',
    badgeColor: 'badge-cyan',
    description: 'Designed for grinding rare drops in OSRS bosses, Terraria Rod of Discord, and WoW mounts. Calculates cumulative probability curves and dry-streak simulations.',
    toolType: 'native',
    componentKey: 'drop_calculator',
    actionText: 'Simulate Drop Odds'
  },
  {
    id: 'tool_schedule1_companion',
    title: 'Schedule 1 Street Lab Companion',
    game: 'Schedule 1',
    targetGames: ['Schedule 1'],
    category: 'External Hosted Station',
    icon: '🧪',
    badge: 'Full Embedded App',
    badgeColor: 'badge-steampunk',
    description: 'The definitive mixing station, GPS map with POI finder, customer order solver, and recipe book for Schedule 1.',
    toolType: 'sandbox',
    embedUrl: 'https://schedule1-companion.codelogiic.workers.dev/',
    actionText: 'Launch Street Lab Hub'
  },
  {
    id: 'tool_omniscores_timer',
    title: 'OmniScores Web Timer',
    game: 'Catan & Board Games',
    targetGames: ['Catan', 'Board Games'],
    category: 'External Hosted Tool',
    icon: '⏳',
    badge: 'Hosted Tool',
    badgeColor: 'badge-cyan',
    description: 'Standalone turn management and tabletop match clock hosted at timer.omniscores.cc.',
    toolType: 'sandbox',
    embedUrl: 'https://timer.omniscores.cc/',
    actionText: 'Open OmniScores Timer'
  }
];
