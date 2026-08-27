/**
 * WikiSuck - The Tinker's Tool Chest (Hosted Companions & Micro-Apps)
 */

import { TOOLS } from '../data/tools.js';
import { audio } from '../engine/audio.js';
import { isItemBookmarked, toggleBookmark } from '../engine/storage.js';

export function renderToolChest(containerEl, onLaunchTool) {
  if (!containerEl) return;

  let selectedFilter = 'all';

  const render = () => {
    const filteredTools = selectedFilter === 'all' 
      ? TOOLS 
      : TOOLS.filter(t => (t.targetGames && t.targetGames.some(g => g.toLowerCase().includes(selectedFilter.toLowerCase()))) || t.game.toLowerCase().includes(selectedFilter.toLowerCase()));

    const filters = [
      { id: 'all', label: '⚡ All Tools' },
      { id: 'catan', label: '🎲 Catan' },
      { id: 'minecraft', label: '⛏️ Minecraft' },
      { id: 'terraria', label: '🗡️ Terraria' },
      { id: 'runescape', label: '⚔️ OSRS' },
      { id: 'wow', label: '🛡️ WoW' },
      { id: 'schedule 1', label: '🧪 Schedule 1' }
    ];

    containerEl.innerHTML = `
      <!-- Tool Chest Subheader -->
      <div class="desk-panel p-4 sm:p-5 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-display font-bold grad-brass-text">Tinker's Tool Chest</h2>
          <p class="text-xs sm:text-sm text-brass-light/80">Interactive companion micro-apps & hosted calculators. Zero ads, zero bloat.</p>
        </div>
        <div class="flex items-center gap-2 text-xs font-mono text-amber-400/90 bg-amber-950/40 px-3 py-1.5 rounded-lg border border-amber-500/30">
          <span>⚡ ${TOOLS.length} Active Companions Loaded</span>
        </div>
      </div>

      <!-- Quick Filter Bar -->
      <div class="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        ${filters.map(f => `
          <button class="filter-pill px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap cursor-pointer border ${selectedFilter === f.id ? 'bg-amber-500/20 text-amber-300 border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.3)]' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-amber-500/40 hover:text-slate-200'}" data-filter="${f.id}">
            ${f.label}
          </button>
        `).join('')}
      </div>

      <!-- Tools Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6" id="tools-grid">
        ${filteredTools.map(tool => {
          const bookmarked = isItemBookmarked(tool.id);
          const targetTags = tool.targetGames || [tool.game];
          return `
            <div class="tool-workbench-card" data-tool-id="${tool.id}">
              <div>
                <!-- Top Row: Icon, Game, Bookmark -->
                <div class="flex items-start justify-between gap-3 mb-3">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-xl bg-slate-900 border border-amber-500/40 flex items-center justify-center text-2xl shadow-inner flex-shrink-0">
                      ${tool.icon}
                    </div>
                    <div>
                      <h3 class="font-display font-bold text-base text-amber-100 leading-snug">${tool.title}</h3>
                      <span class="text-xs text-amber-400/80 font-mono">${tool.game}</span>
                    </div>
                  </div>
                  <button class="text-base text-slate-400 hover:text-amber-300 transition-colors btn-bookmark" data-tool-id="${tool.id}" title="${bookmarked ? 'Remove Bookmark' : 'Bookmark Tool'}">
                    ${bookmarked ? '★' : '☆'}
                  </button>
                </div>

                <!-- Target Game Tags -->
                <div class="flex items-center gap-1.5 flex-wrap mb-3">
                  ${targetTags.map(tag => `<span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-amber-500/20 text-amber-200/90">${tag}</span>`).join('')}
                </div>

                <!-- Description -->
                <p class="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  ${tool.description}
                </p>
              </div>

              <!-- Action Bar -->
              <div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                <span class="${tool.badgeColor || 'badge-steampunk'}">${tool.badge}</span>
                <button class="btn-brass text-xs py-2 px-4 btn-launch-tool" data-tool-id="${tool.id}">
                  ${tool.actionText || 'Launch Tool'} &rarr;
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Bind Filter Buttons
    const filterBtns = containerEl.querySelectorAll('.filter-pill');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        audio.play('click');
        selectedFilter = btn.getAttribute('data-filter');
        render();
      });
    });

    // Bind Launch Buttons
    const launchBtns = containerEl.querySelectorAll('.btn-launch-tool');
    launchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        audio.play('steam');
        const toolId = btn.getAttribute('data-tool-id');
        const tool = TOOLS.find(t => t.id === toolId);
        if (tool && onLaunchTool) onLaunchTool(tool);
      });
    });

    // Bind Bookmark Toggles
    const bookmarkBtns = containerEl.querySelectorAll('.btn-bookmark');
    bookmarkBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        audio.play('click');
        const toolId = btn.getAttribute('data-tool-id');
        const tool = TOOLS.find(t => t.id === toolId);
        if (tool) {
          toggleBookmark(tool);
          render();
        }
      });
    });
  };

  render();
}
