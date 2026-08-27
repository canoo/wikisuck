/**
 * WikiSuck - Desk Header Component
 * Contains Brass brand plate, Nixie tube clock, theme selector, audio switch, and user profile
 */

import { audio } from '../engine/audio.js';
import { getSavedTheme, saveTheme } from '../engine/storage.js';
import { getCurrentUser } from '../engine/firebase.js';

export function renderDeskHeader(containerEl, onOpenAuth) {
  if (!containerEl) return;

  const currentTheme = getSavedTheme();
  const user = getCurrentUser();

  containerEl.className = 'desk-panel p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4';
  containerEl.innerHTML = `
    <!-- Corner Rivets -->
    <div class="rivet rivet-tl"></div>
    <div class="rivet rivet-tr"></div>
    <div class="rivet rivet-bl"></div>
    <div class="rivet rivet-br"></div>

    <!-- Left: Brand Nameplate with Pixel Logo -->
    <div class="flex items-center gap-3.5 cursor-pointer group" id="btn-brand-home">
      <div class="w-12 h-12 rounded-xl bg-slate-950 border-2 border-amber-400/80 overflow-hidden flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.5)] flex-shrink-0 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all duration-300">
        <img src="/logo.jpg" alt="WikiSuck Logo" class="w-full h-full object-cover pixelated" />
      </div>
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-2xl sm:text-3xl font-black font-display tracking-wider grad-brass-text glitch-text cursor-pointer" data-text="WIKISUCK">WIKISUCK</h1>
          <span class="badge-steampunk hidden sm:inline-flex">ZERO-BLOAT</span>
        </div>
        <p class="text-xs text-brass-light/80 font-sans group-hover:text-cyan-300 transition-colors">Neo-Steampunk Game Companion & Tinker Lab</p>
      </div>
    </div>

    <!-- Center: Live Nixie Clock Display -->
    <div class="flex items-center gap-2">
      <div class="nixie-display" id="nixie-clock" title="Master Chronometer">
        <span id="nixie-hours">00</span>:<span id="nixie-minutes">00</span>:<span id="nixie-seconds">00</span>
      </div>
    </div>

    <!-- Right: Atmosphere Selector, SFX Switch, Profile -->
    <div class="flex items-center gap-2 sm:gap-3 flex-wrap justify-center">
      <!-- Theme Switcher Dropdown -->
      <div class="relative inline-block">
        <select id="theme-selector" class="bg-slate-900/90 text-brass-light border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-xs font-serif font-bold cursor-pointer outline-none hover:border-amber-400">
          <option value="steampunk" ${currentTheme === 'steampunk' ? 'selected' : ''}>⚙️ Brass & Steam</option>
          <option value="cyber" ${currentTheme === 'cyber' ? 'selected' : ''}>⚡ Cyber-Alchemist</option>
          <option value="arcane" ${currentTheme === 'arcane' ? 'selected' : ''}>🔮 Arcane Grimoire</option>
          <option value="terminal" ${currentTheme === 'terminal' ? 'selected' : ''}>📟 Nixie Terminal</option>
        </select>
      </div>

      <!-- Audio Mute / Unmute Button -->
      <button id="btn-toggle-audio" class="btn-dark-brass text-xs py-1.5 px-3" title="Toggle Mechanical Audio Effects">
        <span id="audio-icon">${audio.isMuted ? '🔇' : '🔊'}</span>
        <span class="hidden sm:inline" id="audio-label">${audio.isMuted ? 'Muted' : 'SFX'}</span>
      </button>

      <!-- User Profile Identity Card Button -->
      <button id="btn-user-profile" class="btn-brass text-xs py-1.5 px-3 flex items-center gap-2">
        <span>${user.photoURL ? `<img src="${user.photoURL}" class="w-4 h-4 rounded-full" />` : (user.isAnonymous ? '👤' : '👑')}</span>
        <span class="max-w-[110px] truncate font-mono">${user.displayName}</span>
      </button>
    </div>
  `;

  // Start Nixie Clock Ticker
  const updateClock = () => {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, '0');
    const hEl = containerEl.querySelector('#nixie-hours');
    const mEl = containerEl.querySelector('#nixie-minutes');
    const sEl = containerEl.querySelector('#nixie-seconds');
    if (hEl && mEl && sEl) {
      hEl.textContent = pad(now.getHours());
      mEl.textContent = pad(now.getMinutes());
      sEl.textContent = pad(now.getSeconds());
    }
  };
  updateClock();
  const clockInterval = setInterval(updateClock, 1000);

  // Theme Selector Event
  const themeSelect = containerEl.querySelector('#theme-selector');
  themeSelect.addEventListener('change', (e) => {
    audio.play('toggle');
    saveTheme(e.target.value);
  });

  // Audio Toggle Event
  const audioBtn = containerEl.querySelector('#btn-toggle-audio');
  audioBtn.addEventListener('click', () => {
    const isMuted = audio.toggleMute();
    audio.play('click');
    const icon = containerEl.querySelector('#audio-icon');
    const label = containerEl.querySelector('#audio-label');
    if (icon) icon.textContent = isMuted ? '🔇' : '🔊';
    if (label) label.textContent = isMuted ? 'Muted' : 'SFX';
  });

  // Profile Button Event
  const profileBtn = containerEl.querySelector('#btn-user-profile');
  profileBtn.addEventListener('click', () => {
    audio.play('click');
    if (onOpenAuth) onOpenAuth();
  });

  return () => clearInterval(clockInterval);
}
