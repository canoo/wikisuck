/**
 * WikiSuck - Community Suggestion & Tool Submission Modal
 */

import { submitSuggestion } from '../engine/firebase.js';
import { audio } from '../engine/audio.js';

export function renderSubmitModal(containerEl, onSubmitted, onClose, showToast) {
  if (!containerEl) return;

  containerEl.innerHTML = `
    <div class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-auto">
      <div class="modal-chassis max-w-lg w-full p-5 sm:p-7 space-y-5 relative animate-scale-up">
        <!-- Rivets -->
        <div class="rivet rivet-tl"></div>
        <div class="rivet rivet-tr"></div>
        <div class="rivet rivet-bl"></div>
        <div class="rivet rivet-br"></div>

        <!-- Header -->
        <div class="flex items-center justify-between border-b border-amber-500/20 pb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-xl">💡</div>
            <div>
              <h2 class="font-display font-bold text-lg grad-brass-text">Suggest a Game Companion</h2>
              <p class="text-xs text-brass-light/70 font-mono">Ranked on the Public Suggestion Board</p>
            </div>
          </div>
          <button id="btn-close-submit" class="text-slate-400 hover:text-amber-300 text-lg font-mono">✕</button>
        </div>

        <!-- Form -->
        <form id="form-suggest" class="space-y-4">
          <div>
            <label class="block text-xs font-serif font-bold text-amber-200 mb-1">Game Title</label>
            <input type="text" id="input-game-name" class="steampunk-input text-sm" placeholder="e.g. Helldivers 2, Diablo IV, Balatro" required />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-serif font-bold text-amber-200 mb-1">Tool Concept Title</label>
              <input type="text" id="input-tool-title" class="steampunk-input text-sm" placeholder="e.g. Galactic War Map & Stratagem DPS" required />
            </div>
            <div>
              <label class="block text-xs font-serif font-bold text-amber-200 mb-1">Category</label>
              <select id="select-category" class="steampunk-input text-sm bg-slate-900">
                <option value="Action RPG">Action RPG</option>
                <option value="Tabletop / Board Game">Tabletop / Board Game</option>
                <option value="Survival / Crafting">Survival / Crafting</option>
                <option value="MMORPG">MMORPG</option>
                <option value="Roguelike / Indie">Roguelike / Indie</option>
                <option value="Strategy / Sim">Strategy / Sim</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-serif font-bold text-amber-200 mb-1">What interactive tools / math are missing from current wikis?</label>
            <textarea id="input-description" rows="3" class="steampunk-input text-sm" placeholder="Describe the calculator, timers, or fast tables that would replace cluttered wiki text..." required></textarea>
          </div>

          <div class="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
            <button type="button" id="btn-cancel-submit" class="btn-dark-brass text-xs py-2 px-4">Cancel</button>
            <button type="submit" class="btn-brass text-xs py-2 px-6 shadow-lg">🚀 Publish to Board (+1 Vote)</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Submit Handler
  const form = containerEl.querySelector('#form-suggest');
  form.onsubmit = async (e) => {
    e.preventDefault();
    audio.play('bell');

    const game = containerEl.querySelector('#input-game-name').value;
    const title = containerEl.querySelector('#input-tool-title').value;
    const category = containerEl.querySelector('#select-category').value;
    const description = containerEl.querySelector('#input-description').value;

    const newReq = await submitSuggestion({ game, title, category, description });
    if (showToast) showToast(`💡 "${title}" published and ranked on the suggestion board!`, 'success');
    if (onSubmitted) onSubmitted(newReq);
    if (onClose) onClose();
  };

  containerEl.querySelector('#btn-close-submit').onclick = () => {
    audio.play('click');
    if (onClose) onClose();
  };
  containerEl.querySelector('#btn-cancel-submit').onclick = () => {
    audio.play('click');
    if (onClose) onClose();
  };
}
