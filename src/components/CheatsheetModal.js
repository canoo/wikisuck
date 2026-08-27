/**
 * WikiSuck - Zero-Bloat Game Cheatsheet Modal
 * Displays instantly readable, ad-free tables and calculators
 */

import { audio } from '../engine/audio.js';

export function renderCheatsheetModal(containerEl, game, onLaunchCompanion, onClose, showToast) {
  if (!containerEl || !game) return;

  containerEl.innerHTML = `
    <div class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-auto">
      <div class="modal-chassis max-w-3xl w-full p-5 sm:p-7 space-y-6 relative animate-scale-up">
        <!-- Rivets -->
        <div class="rivet rivet-tl"></div>
        <div class="rivet rivet-tr"></div>
        <div class="rivet rivet-bl"></div>
        <div class="rivet rivet-br"></div>

        <!-- Header -->
        <div class="flex items-center justify-between border-b border-amber-500/20 pb-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-slate-900 border border-amber-400 flex items-center justify-center text-2xl shadow-inner">
              ${game.icon}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h2 class="font-display font-bold text-xl grad-brass-text">${game.title}</h2>
                <span class="${game.badgeColor || 'badge-steampunk'}">${game.badge}</span>
              </div>
              <p class="text-xs text-brass-light/70 font-mono">${game.cheatsheet?.title || 'Quick Codex'}</p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            ${game.hasExternalCompanion ? `
              <button id="btn-launch-from-cheat" class="btn-brass text-xs py-1.5 px-3">
                🚀 Launch Companion
              </button>
            ` : ''}
            <button id="btn-close-cheat" class="text-slate-400 hover:text-amber-300 text-lg font-mono px-2">✕</button>
          </div>
        </div>

        <!-- Cheatsheet Content Sections -->
        <div class="space-y-5 max-h-[60vh] overflow-y-auto pr-2">
          ${(game.cheatsheet?.sections || []).map(sec => `
            <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h3 class="font-serif font-bold text-sm text-amber-200 uppercase tracking-wider flex items-center gap-2">
                <span>⚡</span>
                <span>${sec.heading}</span>
              </h3>
              <div class="space-y-2">
                ${sec.items.map(item => `
                  <div class="p-2.5 rounded-lg bg-black/50 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-amber-500/30 transition-colors">
                    <span class="font-bold text-xs sm:text-sm text-amber-100">${item.name}</span>
                    <div class="flex items-center gap-2">
                      <span class="text-xs text-slate-300 font-mono">${item.detail}</span>
                      <button class="text-[11px] text-amber-400 hover:text-amber-200 btn-copy-item font-mono" data-text="${item.name}: ${item.detail}" title="Copy to clipboard">
                        📋
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  // Copy buttons
  containerEl.querySelectorAll('.btn-copy-item').forEach(btn => {
    btn.onclick = () => {
      audio.play('click');
      const text = btn.getAttribute('data-text');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
        if (showToast) showToast('Copied to clipboard!', 'success');
      }
    };
  });

  // Launch companion
  const launchBtn = containerEl.querySelector('#btn-launch-from-cheat');
  if (launchBtn) {
    launchBtn.onclick = () => {
      audio.play('steam');
      if (onLaunchCompanion) onLaunchCompanion(game);
    };
  }

  // Close
  containerEl.querySelector('#btn-close-cheat').onclick = () => {
    audio.play('click');
    if (onClose) onClose();
  };
}
