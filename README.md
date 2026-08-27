# ⚙️ WikiSuck (`wikisuck.com`)
### *The Zero-Bloat Anti-Fandom Game Companion & Neo-Steampunk Tinker Workshop*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF.svg)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-11.4-FFCA28.svg)](https://firebase.google.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02.svg)](https://greensock.com/gsap/)

Modern gaming wikis have become bloated, ad-ridden, sluggish monopolies. **WikiSuck** is an open-source, community-driven platform and tinker workshop built to deliver **instant calculators, live turn timers, reverse recipe solvers, loot RNG tools, and zero-bloat cheatsheets** in under 2 seconds.

---

## 🌟 Key Features

- **Neo-Steampunk Tinker Desk UI**: Rich mahogany & obsidian panels, brass border rivets, live Nixie tube chronometers, mechanical switch audio synthesis (Web Audio API), and ambient steam particle FX.
- **The Grand Codex**: Instant, searchable, ad-free gaming cheatsheets for:
  - 🧪 **Schedule 1**: Street Lab mixing station, GPS directory, and profit multiplier reverse solver.
  - 🎲 **Catan & Tabletop**: Turn countdown timer, 2d6 dice distribution simulator, victory point scorecard, trade ratios.
  - ⛏️ **Minecraft**: Potion brewing flowchart, nether coordinate calculator (8:1 ratio), beacon requirements.
  - 🗡️ **Terraria**: Boss progression flowchart, potion alchemy matrix, NPC housing biome pairings.
  - ⚔️ **RuneScape / OSRS**: High Alchemy profit margins, herb patch timers (80m cycle), birdhouse runs.
  - 🛡️ **World of Warcraft**: Weekly reset countdowns, Great Vault slot thresholds, Mythic+ affixes.
- **Interactive Tool Chest**:
  - *OmniBoard Turn Timer & Dice Foundry* (Live turn timers with audio warnings & 2d6 physics roller).
  - *Universal Alchemy & Crafting Combiner* (Compounding ingredient multipliers & profit margins).
  - *Nixie Multi-Raid Tachometer* (Simultaneous countdowns for boss spawns, daily resets, and farming patches).
  - *Loot Probability & RNG Forge* (Binomial probability curves & "Kills for 90% confidence").
  - *Universal Companion Sandbox* (Embed external web apps seamlessly in a desk frame).
- **Public Suggestion Board**:
  - Community upvote-only ranking system to vote for upcoming game companions.
- **Developer Guild**:
  - Open-source contributor onboarding, embed specification, and easy pull request integration.
- **Firebase Authentication & Cloud Sync**:
  - Google Sign-In + Guest Profiles, Tinker Ranks, synced bookmarks, and upvotes (with full offline `localStorage` fallback).

---

## 🚀 Quick Start

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/canoo/wikisuck.git
cd wikisuck
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Production Build
```bash
npm run build
```
The optimized bundle is built into the `dist/` directory, ready for instant deployment to Cloudflare Pages, GitHub Pages, or Firebase Hosting.

---

## 📦 How to Add Your Game Companion to WikiSuck

WikiSuck welcomes all game tool makers and developers! You can list your existing tool (hosted on Cloudflare Workers, Vercel, or GitHub Pages) by submitting a PR editing `src/data/tools.js`:

```javascript
{
  id: 'my_game_tool',
  title: 'Monster Hunter Weakness Matrix',
  game: 'Monster Hunter Wilds',
  category: 'Action RPG Utility',
  icon: '🐉',
  badge: 'Community Verified',
  description: 'Interactive elemental hitzone calculator and carve drops.',
  toolType: 'sandbox', // 'sandbox' or 'native'
  embedUrl: 'https://my-tool-url.workers.dev/',
  actionText: 'Launch Hunter Matrix'
}
```

---

## 🛡️ License

MIT License &copy; 2026 canoo & The WikiSuck Open Source Community.
