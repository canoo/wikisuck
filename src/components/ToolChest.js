/**
 * WikiSuck - The Tinker's Tool Chest (Hosted Companions & Micro-Apps)
 */

import { TOOLS } from '../data/tools.js';
import { audio } from '../engine/audio.js';
import { isItemBookmarked, toggleBookmark } from '../engine/storage.js';

export function renderToolChest(containerEl, onLaunchTool) {
  if (!containerEl) return;

  const render = () => {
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

      <!-- Tools Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        ${TOOLS.map(tool => {
          const bookmarked = isItemBookmarked(tool.id);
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
