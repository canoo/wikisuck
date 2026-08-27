/**
 * WikiSuck - Nixie Multi-Raid & Boss Tachometer
 * Multi-interval countdown timers with audio alarms
 */

import { audio } from '../../engine/audio.js';
import { getSavedTimers, saveCustomTimers } from '../../engine/storage.js';

export function renderRaidTachometer(containerEl, onClose) {
  if (!containerEl) return;

  const defaultTimers = [
    { id: 't1', title: 'OSRS Herb Patch', remainingSecs: 80 * 60, totalSecs: 80 * 60, isRunning: false },
    { id: 't2', title: 'WoW Weekly Reset', remainingSecs: 14400, totalSecs: 14400, isRunning: true },
    { id: 't3', title: 'Terraria Boss Nightfall', remainingSecs: 540, totalSecs: 540, isRunning: false },
    { id: 't4', title: 'Custom Loot Cooldown', remainingSecs: 300, totalSecs: 300, isRunning: false }
  ];

  let timers = getSavedTimers() || defaultTimers;
  let interval = null;

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    const pad = (n) => n.toString().padStart(2, '0');
    if (h > 0) return `${pad(h)}:${pad(m)}:${pad(s)}`;
    return `${pad(m)}:${pad(s)}`;
  };

  const tick = () => {
    let changed = false;
    timers.forEach(t => {
      if (t.isRunning && t.remainingSecs > 0) {
        t.remainingSecs--;
        changed = true;
        if (t.remainingSecs === 0) {
          audio.play('alarm');
        }
      }
    });
    if (changed) {
      timers.forEach(t => {
        const el = containerEl.querySelector(`#timer-display-${t.id}`);
        if (el) el.textContent = formatTime(t.remainingSecs);
      });
    }
  };

  interval = setInterval(tick, 1000);

  const render = () => {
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
              <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-xl">⏱️</div>
              <div>
                <h2 class="font-display font-bold text-xl grad-brass-text">Nixie Raid Tachometer</h2>
                <p class="text-xs text-brass-light/70">Multi-Channel Respawn & Reset Timers</p>
              </div>
            </div>
            <button id="btn-close-tach" class="text-slate-400 hover:text-amber-300 text-lg font-mono">✕</button>
          </div>

          <!-- Timers List -->
          <div class="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            ${timers.map(t => `
              <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div class="font-bold text-sm text-amber-100">${t.title}</div>
                  <div class="text-[11px] text-slate-400 font-mono">Interval: ${Math.round(t.totalSecs / 60)} mins</div>
                </div>

                <div class="flex items-center gap-3 justify-between sm:justify-end">
                  <div class="nixie-display text-xl sm:text-2xl py-1 px-3" id="timer-display-${t.id}">
                    ${formatTime(t.remainingSecs)}
                  </div>
                  
                  <div class="flex items-center gap-1.5">
                    <button class="btn-brass text-xs py-1.5 px-3 btn-toggle-timer" data-id="${t.id}">
                      ${t.isRunning ? '⏸ Pause' : '▶ Start'}
                    </button>
                    <button class="btn-dark-brass text-xs py-1.5 px-2 btn-reset-timer" data-id="${t.id}">
                      🔄
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Toggle timer
    containerEl.querySelectorAll('.btn-toggle-timer').forEach(btn => {
      btn.onclick = () => {
        audio.play('click');
        const id = btn.getAttribute('data-id');
        const t = timers.find(x => x.id === id);
        if (t) {
          t.isRunning = !t.isRunning;
          saveCustomTimers(timers);
          render();
        }
      };
    });

    // Reset timer
    containerEl.querySelectorAll('.btn-reset-timer').forEach(btn => {
      btn.onclick = () => {
        audio.play('click');
        const id = btn.getAttribute('data-id');
        const t = timers.find(x => x.id === id);
        if (t) {
          t.remainingSecs = t.totalSecs;
          t.isRunning = false;
          saveCustomTimers(timers);
          render();
        }
      };
    });

    // Close
    containerEl.querySelector('#btn-close-tach').onclick = () => {
      clearInterval(interval);
      audio.play('click');
      if (onClose) onClose();
    };
  };

  render();
}
