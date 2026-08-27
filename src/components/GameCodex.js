/**
 * WikiSuck - The Grand Game Codex (Zero-Bloat Wiki Hub)
 * Filterable, searchable directory with instant cheatsheet access
 */

import { GAMES } from '../data/games.js';
import { audio } from '../engine/audio.js';

export function renderGameCodex(containerEl, onOpenCheatsheet, onLaunchCompanion) {
  if (!containerEl) return;

  let currentCategory = 'all';
  let searchQuery = '';

  const render = () => {
    // Filter games
    const filtered = GAMES.filter(g => {
      const matchesCat = currentCategory === 'all' || g.category.toLowerCase().includes(currentCategory.toLowerCase());
      const matchesSearch = searchQuery === '' || 
        g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });

    containerEl.innerHTML = `
      <!-- Codex Header Bar with Search & Filter -->
      <div class="desk-panel p-4 sm:p-5 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <!-- Search Input with Keyboard Shortcut Indicator -->
        <div class="relative w-full md:w-96">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-brass-light/60">🔍</span>
          <input 
            type="text" 
            id="codex-search-input" 
            class="steampunk-input pl-9 pr-12 text-sm" 
            placeholder="Search zero-bloat game codex..." 
            value="${searchQuery}" 
          />
          <span class="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-amber-400 border border-amber-500/30">/</span>
        </div>

        <!-- Category Filter Pills -->
        <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center w-full md:w-auto">
          ${[
            { id: 'all', label: 'All Codex' },
            { id: 'tabletop', label: '🎲 Tabletop' },
            { id: 'survival', label: '⛏️ Survival' },
            { id: 'rpg', label: '🗡️ RPG' },
            { id: 'mmo', label: '⚔️ MMO' }
          ].map(cat => `
            <button 
              class="btn-dark-brass text-xs py-1.5 px-3 rounded-full ${currentCategory === cat.id ? 'border-amber-400 text-amber-300 bg-amber-950/40 shadow-[0_0_8px_rgba(245,158,11,0.3)]' : ''}" 
              data-cat="${cat.id}">
              ${cat.label}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Anti-Fandom Notice Banner -->
      <div class="mb-6 p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between text-xs text-amber-200/90 gap-3">
        <div class="flex items-center gap-2.5">
          <span class="text-base">🛡️</span>
          <span><strong>Zero-Bloat Guarantee:</strong> 0 popups. 0 autoplay videos. 0 paywalls. Instant gaming math, recipes, and companion tools.</span>
        </div>
        <a href="#view-community" id="btn-request-game-banner" class="text-amber-400 font-bold hover:underline whitespace-nowrap">Suggest a Game &rarr;</a>
      </div>

      <!-- Grimoire Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        ${filtered.map(game => `
          <div class="grimoire-card p-5 sm:p-6 flex flex-col justify-between" data-game-id="${game.id}">
            <div>
              <!-- Card Header -->
              <div class="flex items-start justify-between gap-3 mb-3">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-xl bg-slate-900 border border-amber-500/40 flex items-center justify-center text-2xl shadow-inner">
                    ${game.icon}
                  </div>
                  <div>
                    <h3 class="font-display font-bold text-lg text-amber-100">${game.title}</h3>
                    <span class="text-xs text-amber-400/80 font-mono">${game.category}</span>
                  </div>
                </div>
                <span class="${game.badgeColor || 'badge-steampunk'}">${game.badge}</span>
              </div>

              <!-- Description -->
              <p class="text-xs sm:text-sm text-slate-300 mb-4 line-clamp-2 leading-relaxed">
                ${game.description}
              </p>

              <!-- Quick Stats Pill Matrix -->
              <div class="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-950/60 border border-white/5 mb-4 text-center">
                ${game.quickStats.map(stat => `
                  <div>
                    <div class="text-[10px] text-slate-400 uppercase tracking-wider font-mono">${stat.label}</div>
                    <div class="text-xs font-bold text-amber-300 font-mono truncate">${stat.value}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex items-center gap-2.5 pt-2 border-t border-slate-800">
              <button class="btn-brass flex-1 text-xs py-2 btn-view-cheatsheet" data-game-id="${game.id}">
                📜 Open Cheatsheet
              </button>
              ${game.hasExternalCompanion ? `
                <button class="btn-dark-brass text-xs py-2 btn-launch-companion" data-game-id="${game.id}" title="Launch Sandbox Companion">
                  🚀 Launch
                </button>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>

      ${filtered.length === 0 ? `
        <div class="desk-panel p-12 text-center text-slate-400">
          <div class="text-4xl mb-3">🔍</div>
          <h4 class="font-display text-lg text-amber-200 mb-1">No Grimoires Found</h4>
          <p class="text-xs mb-4">No game codex matches "${searchQuery}". Would you like to request it on the suggestion board?</p>
          <button id="btn-suggest-notfound" class="btn-brass text-xs py-2 px-4">
            🗳️ Suggest This Game to Community
          </button>
        </div>
      ` : ''}
    `;

    // Bind Search Input
    const searchInput = containerEl.querySelector('#codex-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
        // Restore focus
        const newSearch = containerEl.querySelector('#codex-search-input');
        if (newSearch) {
          newSearch.focus();
          newSearch.setSelectionRange(searchQuery.length, searchQuery.length);
        }
      });
    }

    // Bind Category Pills
    const catButtons = containerEl.querySelectorAll('[data-cat]');
    catButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        audio.play('click');
        currentCategory = btn.getAttribute('data-cat');
        render();
      });
    });

    // Bind Cheatsheet Buttons
    const cheatBtns = containerEl.querySelectorAll('.btn-view-cheatsheet');
    cheatBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        audio.play('steam');
        const gId = btn.getAttribute('data-game-id');
        const game = GAMES.find(g => g.id === gId);
        if (game && onOpenCheatsheet) onOpenCheatsheet(game);
      });
    });

    // Bind Companion Launcher Buttons
    const launchBtns = containerEl.querySelectorAll('.btn-launch-companion');
    launchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        audio.play('click');
        const gId = btn.getAttribute('data-game-id');
        const game = GAMES.find(g => g.id === gId);
        if (game && onLaunchCompanion) onLaunchCompanion(game);
      });
    });

    // Suggest Game Trigger
    const suggestBtn = containerEl.querySelector('#btn-request-game-banner');
    if (suggestBtn) {
      suggestBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const commTab = document.querySelector('[data-tab="community"]');
        if (commTab) commTab.click();
      });
    }
    const suggestNotFound = containerEl.querySelector('#btn-suggest-notfound');
    if (suggestNotFound) {
      suggestNotFound.addEventListener('click', () => {
        const commTab = document.querySelector('[data-tab="community"]');
        if (commTab) commTab.click();
      });
    }
  };

  // Keyboard shortcut '/' to search
  window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      const input = containerEl.querySelector('#codex-search-input');
      if (input) {
        input.focus();
        input.select();
      }
    }
  });

  render();
}
