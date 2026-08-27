/**
 * WikiSuck - Loot Probability & RNG Streak Forge
 * Calculates Binomial Distribution, Dry-Streak Odds, and Confidence Thresholds
 */

import { audio } from '../../engine/audio.js';

export function renderDropCalculator(containerEl, onClose) {
  if (!containerEl) return;

  let denominator = 512;
  let attempts = 300;

  const calculateOdds = () => {
    const p = 1 / denominator;
    const q = 1 - p;
    // P(at least 1 drop) = 1 - (1 - p)^n
    const chanceAtLeastOne = (1 - Math.pow(q, attempts)) * 100;
    const chanceDry = 100 - chanceAtLeastOne;

    // Kills for 50%, 90%, 99%
    // 1 - (1-p)^n = threshold => (1-p)^n = 1 - threshold => n = ln(1 - threshold) / ln(1-p)
    const killsFor50 = Math.ceil(Math.log(1 - 0.5) / Math.log(q));
    const killsFor90 = Math.ceil(Math.log(1 - 0.9) / Math.log(q));
    const killsFor99 = Math.ceil(Math.log(1 - 0.99) / Math.log(q));

    return {
      chanceAtLeastOne: chanceAtLeastOne.toFixed(2),
      chanceDry: chanceDry.toFixed(2),
      killsFor50,
      killsFor90,
      killsFor99
    };
  };

  const render = () => {
    const stats = calculateOdds();

    containerEl.innerHTML = `
      <div class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-auto">
        <div class="modal-chassis max-w-2xl w-full p-5 sm:p-7 space-y-6 relative animate-scale-up">
          <!-- Rivets -->
          <div class="rivet rivet-tl"></div>
          <div class="rivet rivet-tr"></div>
          <div class="rivet rivet-bl"></div>
          <div class="rivet rivet-br"></div>

          <!-- Header -->
          <div class="flex items-center justify-between border-b border-amber-500/20 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-xl">💎</div>
              <div>
                <h2 class="font-display font-bold text-xl grad-brass-text">Loot Probability & RNG Forge</h2>
                <p class="text-xs text-brass-light/70">Binomial Distribution & Dry Streak Confidence Curves</p>
              </div>
            </div>
            <button id="btn-close-drop" class="text-slate-400 hover:text-amber-300 text-lg font-mono">✕</button>
          </div>

          <!-- Inputs -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-serif font-bold text-amber-200 mb-1">Item Drop Rate (1 in X)</label>
              <div class="flex items-center gap-2">
                <span class="text-amber-300 font-mono font-bold">1 / </span>
                <input type="number" id="input-denominator" class="steampunk-input font-mono" value="${denominator}" min="1" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-serif font-bold text-amber-200 mb-1">Number of Kills / Rolls</label>
              <input type="number" id="input-attempts" class="steampunk-input font-mono" value="${attempts}" min="1" />
            </div>
          </div>

          <!-- Results Matrix -->
          <div class="p-6 rounded-2xl bg-black/70 border border-amber-500/30 space-y-4">
            <div class="text-center">
              <div class="text-xs text-slate-400 font-mono uppercase tracking-widest mb-1">Chance of Getting at least 1 Drop</div>
              <div class="nixie-display text-4xl sm:text-5xl py-2 px-6 mx-auto inline-block">
                ${stats.chanceAtLeastOne}%
              </div>
              <div class="text-xs text-slate-400 font-mono mt-2">
                Odds of going completely dry: <span class="text-red-400 font-bold">${stats.chanceDry}%</span>
              </div>
            </div>

            <!-- Confidence Thresholds -->
            <div class="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-800 text-center">
              <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <div class="text-[10px] text-slate-400 font-mono">50% Chance</div>
                <div class="text-sm font-bold text-amber-300 font-mono">${stats.killsFor50} Kills</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-900/90 border border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.15)]">
                <div class="text-[10px] text-amber-400 font-mono font-bold">90% Confidence</div>
                <div class="text-sm font-bold text-yellow-200 font-mono">${stats.killsFor90} Kills</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <div class="text-[10px] text-slate-400 font-mono">99% Almost Guaranteed</div>
                <div class="text-sm font-bold text-emerald-400 font-mono">${stats.killsFor99} Kills</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind inputs
    const denInput = containerEl.querySelector('#input-denominator');
    const attInput = containerEl.querySelector('#input-attempts');

    if (denInput) {
      denInput.oninput = (e) => {
        denominator = Math.max(1, parseInt(e.target.value, 10) || 1);
        render();
      };
    }
    if (attInput) {
      attInput.oninput = (e) => {
        attempts = Math.max(1, parseInt(e.target.value, 10) || 1);
        render();
      };
    }

    containerEl.querySelector('#btn-close-drop').onclick = () => {
      audio.play('click');
      if (onClose) onClose();
    };
  };

  render();
}
