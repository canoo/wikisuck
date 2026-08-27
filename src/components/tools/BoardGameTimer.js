/**
 * WikiSuck - Tabletop Turn Timer & 2d6 Dice Foundry
 * Inspired by OmniScores & Catan companions
 */

import { audio } from '../../engine/audio.js';

export function renderBoardGameTimer(containerEl, onClose) {
  if (!containerEl) return;

  // Local state for the tool
  let turnSeconds = 90;
  let remainingSeconds = 90;
  let isRunning = false;
  let timerInterval = null;
  let activePlayerIndex = 0;
  
  let players = [
    { name: 'Player 1', color: '#ef4444', vp: 2 },
    { name: 'Player 2', color: '#3b82f6', vp: 2 },
    { name: 'Player 3', color: '#eab308', vp: 2 },
    { name: 'Player 4', color: '#10b981', vp: 2 }
  ];

  let lastDiceRoll = [3, 4];
  let rollHistory = [7];

  const updateDisplay = () => {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    const pad = (n) => n.toString().padStart(2, '0');
    
    const timeEl = containerEl.querySelector('#bg-timer-display');
    if (timeEl) {
      timeEl.textContent = `${pad(mins)}:${pad(secs)}`;
      if (remainingSeconds <= 10 && remainingSeconds > 0) {
        timeEl.classList.add('text-red-500', 'animate-pulse');
      } else {
        timeEl.classList.remove('text-red-500', 'animate-pulse');
      }
    }
  };

  const startTimer = () => {
    if (isRunning) return;
    isRunning = true;
    audio.play('click');
    timerInterval = setInterval(() => {
      if (remainingSeconds > 0) {
        remainingSeconds--;
        updateDisplay();
        if (remainingSeconds === 10 || remainingSeconds === 5 || remainingSeconds === 3) {
          audio.play('alarm');
        }
      } else {
        audio.play('alarm');
        nextTurn();
      }
    }, 1000);
    renderControls();
  };

  const pauseTimer = () => {
    isRunning = false;
    audio.play('click');
    clearInterval(timerInterval);
    renderControls();
  };

  const resetTimer = () => {
    pauseTimer();
    remainingSeconds = turnSeconds;
    updateDisplay();
  };

  const nextTurn = () => {
    activePlayerIndex = (activePlayerIndex + 1) % players.length;
    remainingSeconds = turnSeconds;
    audio.play('gear');
    updateDisplay();
    renderPlayers();
  };

  const rollDice = () => {
    audio.play('dice');
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    lastDiceRoll = [d1, d2];
    rollHistory.unshift(d1 + d2);
    if (rollHistory.length > 20) rollHistory.pop();
    renderDice();
  };

  const renderDice = () => {
    const sum = lastDiceRoll[0] + lastDiceRoll[1];
    const diceContainer = containerEl.querySelector('#dice-mount');
    if (diceContainer) {
      diceContainer.innerHTML = `
        <div class="flex items-center gap-3">
          <div class="w-14 h-14 rounded-xl bg-amber-100 text-slate-900 border-2 border-amber-400 font-mono font-black text-2xl flex items-center justify-center shadow-lg transform transition-transform hover:scale-105">
            ${lastDiceRoll[0]}
          </div>
          <span class="text-xl font-bold text-amber-300">+</span>
          <div class="w-14 h-14 rounded-xl bg-amber-100 text-slate-900 border-2 border-amber-400 font-mono font-black text-2xl flex items-center justify-center shadow-lg transform transition-transform hover:scale-105">
            ${lastDiceRoll[1]}
          </div>
          <span class="text-xl font-bold text-amber-300">=</span>
          <div class="w-16 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 font-mono font-black text-3xl flex items-center justify-center shadow-xl border-2 border-yellow-200">
            ${sum}
          </div>
        </div>
      `;
    }
  };

  const renderControls = () => {
    const controlsEl = containerEl.querySelector('#timer-controls-mount');
    if (controlsEl) {
      controlsEl.innerHTML = `
        ${!isRunning ? `
          <button id="btn-timer-start" class="btn-brass text-sm py-2.5 px-6">▶ Start Turn</button>
        ` : `
          <button id="btn-timer-pause" class="btn-dark-brass text-sm py-2.5 px-6">⏸ Pause</button>
        `}
        <button id="btn-timer-next" class="btn-brass text-sm py-2.5 px-6 bg-gradient-to-r from-amber-500 to-yellow-600">
          ⏭ Next Player Turn
        </button>
        <button id="btn-timer-reset" class="btn-dark-brass text-sm py-2.5 px-4">🔄 Reset</button>
      `;

      const sBtn = controlsEl.querySelector('#btn-timer-start');
      if (sBtn) sBtn.onclick = startTimer;
      const pBtn = controlsEl.querySelector('#btn-timer-pause');
      if (pBtn) pBtn.onclick = pauseTimer;
      const nBtn = controlsEl.querySelector('#btn-timer-next');
      if (nBtn) nBtn.onclick = nextTurn;
      const rBtn = controlsEl.querySelector('#btn-timer-reset');
      if (rBtn) rBtn.onclick = resetTimer;
    }
  };

  const renderPlayers = () => {
    const pMount = containerEl.querySelector('#players-mount');
    if (pMount) {
      pMount.innerHTML = players.map((p, idx) => `
        <div class="p-3.5 rounded-xl border ${idx === activePlayerIndex ? 'border-amber-400 bg-amber-950/30 shadow-[0_0_15px_rgba(245,158,11,0.25)]' : 'border-slate-800 bg-slate-950/40'} flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="w-3.5 h-3.5 rounded-full" style="background-color: ${p.color}"></span>
            <div>
              <div class="font-bold text-sm text-amber-100 ${idx === activePlayerIndex ? 'grad-brass-text' : ''}">
                ${p.name} ${idx === activePlayerIndex ? '👑 (Active)' : ''}
              </div>
              <div class="text-[11px] text-slate-400 font-mono">Victory Points: <strong class="text-amber-300">${p.vp}</strong></div>
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <button class="w-7 h-7 rounded bg-slate-800 text-slate-200 font-mono font-bold text-xs hover:bg-slate-700 btn-vp-minus" data-idx="${idx}">-</button>
            <button class="w-7 h-7 rounded bg-amber-600 text-slate-950 font-mono font-bold text-xs hover:bg-amber-500 btn-vp-plus" data-idx="${idx}">+</button>
          </div>
        </div>
      `).join('');

      pMount.querySelectorAll('.btn-vp-plus').forEach(b => {
        b.onclick = () => {
          audio.play('click');
          const i = parseInt(b.getAttribute('data-idx'), 10);
          players[i].vp++;
          renderPlayers();
        };
      });
      pMount.querySelectorAll('.btn-vp-minus').forEach(b => {
        b.onclick = () => {
          audio.play('click');
          const i = parseInt(b.getAttribute('data-idx'), 10);
          if (players[i].vp > 0) players[i].vp--;
          renderPlayers();
        };
      });
    }
  };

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
            <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-xl">🎲</div>
            <div>
              <h2 class="font-display font-bold text-xl grad-brass-text">OmniBoard Companion</h2>
              <p class="text-xs text-brass-light/70">Turn Timer, 2d6 Roller, and VP Ledger</p>
            </div>
          </div>
          <button id="btn-close-tool" class="text-slate-400 hover:text-amber-300 text-lg font-mono">✕</button>
        </div>

        <!-- Timer Nixie Centerpiece -->
        <div class="text-center space-y-3 p-6 rounded-2xl bg-black/70 border border-amber-500/30 shadow-inner">
          <div class="text-xs text-slate-400 uppercase tracking-widest font-mono">Current Player Turn Remaining</div>
          <div class="nixie-display text-4xl sm:text-5xl py-3 px-6 mx-auto inline-block" id="bg-timer-display">
            01:30
          </div>
          <div id="timer-controls-mount" class="flex items-center justify-center gap-3 flex-wrap pt-2"></div>
        </div>

        <!-- 2-Column: Dice Shaker & Player Ledger -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <!-- Left: 2d6 Dice Roller -->
          <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
            <div class="flex items-center justify-between">
              <span class="font-serif font-bold text-sm text-amber-200">2d6 Foundry</span>
              <button id="btn-roll-dice" class="btn-brass text-xs py-1.5 px-3">🎲 Roll 2d6</button>
            </div>
            <div id="dice-mount" class="py-2 flex justify-center"></div>
            <div class="text-[11px] text-slate-400 font-mono">
              Recent Rolls: <span class="text-amber-300 font-bold">${rollHistory.join(', ')}</span>
            </div>
          </div>

          <!-- Right: Player Scorecard -->
          <div class="space-y-2">
            <div class="text-xs font-serif font-bold text-amber-200 mb-1">Player Roster (10 VP to Win)</div>
            <div id="players-mount" class="space-y-2 max-h-48 overflow-y-auto pr-1"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Initial renders
  renderControls();
  renderDice();
  renderPlayers();
  updateDisplay();

  // Close Event
  containerEl.querySelector('#btn-close-tool').onclick = () => {
    clearInterval(timerInterval);
    audio.play('click');
    if (onClose) onClose();
  };

  // Roll Dice Button
  containerEl.querySelector('#btn-roll-dice').onclick = rollDice;
}
