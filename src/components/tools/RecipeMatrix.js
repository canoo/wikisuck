/**
 * WikiSuck - Universal Alchemy & Crafting Combiner Station
 * Inspired by Schedule 1 street lab mixer & survival RPG crafting nodes
 */

import { audio } from '../../engine/audio.js';

export function renderRecipeMatrix(containerEl, onClose) {
  if (!containerEl) return;

  const REAGENTS = [
    { id: 'sulfur', name: 'Refined Sulfur', icon: '🟡', potency: 1.4, cost: 25, trait: 'Volatile Burst' },
    { id: 'quicksilver', name: 'Alchemical Quicksilver', icon: '⚪', potency: 1.8, cost: 60, trait: 'High Fluidity' },
    { id: 'dragons_blood', name: 'Dragon Blood Resin', icon: '🔴', potency: 2.5, cost: 140, trait: 'Infernal Heat' },
    { id: 'nightshade', name: 'Moonlit Nightshade', icon: '🟣', potency: 1.6, cost: 45, trait: 'Silent Veil' },
    { id: 'celestial_dust', name: 'Celestial Stardust', icon: '✨', potency: 3.2, cost: 280, trait: 'Astral Resonance' },
    { id: 'vitriol', name: 'Oil of Vitriol', icon: '🧪', potency: 1.3, cost: 20, trait: 'Acidic Catalyst' }
  ];

  let selectedReagents = ['sulfur', 'quicksilver'];

  const calculateMix = () => {
    let totalCost = 0;
    let combinedMultiplier = 1.0;
    const activeTraits = [];

    selectedReagents.forEach(id => {
      const r = REAGENTS.find(x => x.id === id);
      if (r) {
        totalCost += r.cost;
        combinedMultiplier *= r.potency;
        activeTraits.push(r.trait);
      }
    });

    const finalVal = Math.round(totalCost * combinedMultiplier * 1.5);
    const profit = finalVal - totalCost;

    return {
      totalCost,
      multiplier: combinedMultiplier.toFixed(2),
      finalVal,
      profit,
      activeTraits
    };
  };

  const render = () => {
    const stats = calculateMix();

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
              <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-xl">⚗️</div>
              <div>
                <h2 class="font-display font-bold text-xl grad-brass-text">Universal Alchemy Combiner</h2>
                <p class="text-xs text-brass-light/70">Formulate Recipes & Calculate Compounding Multipliers</p>
              </div>
            </div>
            <button id="btn-close-matrix" class="text-slate-400 hover:text-amber-300 text-lg font-mono">✕</button>
          </div>

          <!-- 2-Column: Reagent Cabinet & Cauldron Matrix -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Left: Available Reagent Cabinet -->
            <div class="space-y-3">
              <div class="text-xs font-serif font-bold text-amber-200 uppercase tracking-wider">Reagent Inventory (Click to add)</div>
              <div class="grid grid-cols-1 gap-2">
                ${REAGENTS.map(r => {
                  const isSelected = selectedReagents.includes(r.id);
                  return `
                    <button class="p-3 rounded-xl border ${isSelected ? 'border-amber-400 bg-amber-950/40 shadow-[0_0_10px_rgba(245,158,11,0.2)]' : 'border-slate-800 bg-slate-900/60'} flex items-center justify-between gap-3 text-left transition-all btn-toggle-reagent" data-id="${r.id}">
                      <div class="flex items-center gap-2.5">
                        <span class="text-xl">${r.icon}</span>
                        <div>
                          <div class="text-xs font-bold text-amber-100">${r.name}</div>
                          <div class="text-[10px] text-slate-400 font-mono">Cost: $${r.cost} • Mult: ${r.potency}x</div>
                        </div>
                      </div>
                      <span class="text-xs font-mono font-bold ${isSelected ? 'text-amber-300' : 'text-slate-500'}">
                        ${isSelected ? '✓ MIXED' : '+ ADD'}
                      </span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Right: The Cauldron / Mix Analyzer -->
            <div class="p-5 rounded-2xl bg-black/70 border border-amber-500/30 shadow-inner flex flex-col justify-between space-y-4">
              <div>
                <div class="text-xs text-amber-300 font-mono uppercase tracking-widest mb-3">Compounded Batch Output</div>
                
                <!-- Output Multiplier Nixie -->
                <div class="nixie-display text-3xl py-2 px-4 w-full justify-center mb-4">
                  ${stats.multiplier}x Multiplier
                </div>

                <div class="space-y-2 text-xs font-mono">
                  <div class="flex justify-between border-b border-slate-800 pb-1.5">
                    <span class="text-slate-400">Total Ingredient Cost:</span>
                    <span class="text-amber-200 font-bold">$${stats.totalCost}</span>
                  </div>
                  <div class="flex justify-between border-b border-slate-800 pb-1.5">
                    <span class="text-slate-400">Estimated Batch Sale:</span>
                    <span class="text-emerald-400 font-bold">$${stats.finalVal}</span>
                  </div>
                  <div class="flex justify-between border-b border-slate-800 pb-1.5">
                    <span class="text-slate-400">Net Profit Margin:</span>
                    <span class="text-yellow-300 font-bold">+$${stats.profit}</span>
                  </div>
                </div>

                <!-- Unlocked Traits -->
                <div class="mt-4">
                  <div class="text-[11px] text-slate-400 font-mono uppercase mb-1.5">Active Traits:</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${stats.activeTraits.length > 0 ? stats.activeTraits.map(t => `
                      <span class="badge-steampunk text-[10px]">${t}</span>
                    `).join('') : '<span class="text-xs text-slate-500 italic">No ingredients mixed yet</span>'}
                  </div>
                </div>
              </div>

              <div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                <button id="btn-clear-matrix" class="btn-dark-brass text-xs py-2 px-3">Clear Cauldron</button>
                <button id="btn-copy-formula" class="btn-brass text-xs py-2 px-4">📋 Copy Formula</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Reagent toggles
    containerEl.querySelectorAll('.btn-toggle-reagent').forEach(btn => {
      btn.onclick = () => {
        audio.play('click');
        const id = btn.getAttribute('data-id');
        if (selectedReagents.includes(id)) {
          selectedReagents = selectedReagents.filter(x => x !== id);
        } else {
          selectedReagents.push(id);
        }
        render();
      };
    });

    // Clear Cauldron
    const clearBtn = containerEl.querySelector('#btn-clear-matrix');
    if (clearBtn) {
      clearBtn.onclick = () => {
        audio.play('steam');
        selectedReagents = [];
        render();
      };
    }

    // Close Button
    containerEl.querySelector('#btn-close-matrix').onclick = () => {
      audio.play('click');
      if (onClose) onClose();
    };
  };

  render();
}
