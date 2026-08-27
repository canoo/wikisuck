/**
 * WikiSuck - Steampunk Identity & Cloud Profile Modal
 * Supports Google Auth, Guest Handles, Tinker Rank Progression
 */

import { getCurrentUser, loginWithGoogle, logoutUser, setGuestHandle } from '../engine/firebase.js';
import { audio } from '../engine/audio.js';

export function renderAuthModal(containerEl, onAuthChanged, onClose, showToast) {
  if (!containerEl) return;

  const user = getCurrentUser();

  containerEl.innerHTML = `
    <div class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-auto">
      <div class="modal-chassis max-w-md w-full p-5 sm:p-6 space-y-5 relative animate-scale-up">
        <!-- Rivets -->
        <div class="rivet rivet-tl"></div>
        <div class="rivet rivet-tr"></div>
        <div class="rivet rivet-bl"></div>
        <div class="rivet rivet-br"></div>

        <!-- Header -->
        <div class="flex items-center justify-between border-b border-amber-500/20 pb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-xl">
              ${user.photoURL ? `<img src="${user.photoURL}" class="w-full h-full rounded-xl" />` : (user.isAnonymous ? '👤' : '👑')}
            </div>
            <div>
              <h2 class="font-display font-bold text-lg grad-brass-text">Tinkerer Identity Card</h2>
              <p class="text-xs text-brass-light/70 font-mono">${user.tinkerRank || 'Novice Mechanist'}</p>
            </div>
          </div>
          <button id="btn-close-auth" class="text-slate-400 hover:text-amber-300 text-lg font-mono">✕</button>
        </div>

        <!-- Identity Details -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div>
            <label class="block text-xs font-serif font-bold text-amber-200 mb-1">Tinkerer Handle</label>
            <div class="flex items-center gap-2">
              <input type="text" id="input-guest-name" class="steampunk-input font-mono text-sm py-1.5" value="${user.displayName || ''}" placeholder="Enter custom handle..." />
              <button id="btn-save-handle" class="btn-brass text-xs py-2 px-3 whitespace-nowrap">Save Tag</button>
            </div>
          </div>

          <div class="text-[11px] text-slate-400 font-mono flex justify-between pt-1">
            <span>Account Status:</span>
            <span class="text-amber-300 font-bold">${user.isAnonymous ? 'Guest / Local Session' : 'Verified Google Account'}</span>
          </div>
        </div>

        <!-- Auth Actions -->
        <div class="space-y-2.5">
          ${user.isAnonymous ? `
            <button id="btn-google-signin" class="btn-brass w-full text-xs sm:text-sm py-2.5 flex items-center justify-center gap-2">
              <svg class="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/></svg>
              <span>Link with Google & Sync Cloud Data</span>
            </button>
          ` : `
            <button id="btn-logout" class="btn-dark-brass w-full text-xs sm:text-sm py-2">
              Sign Out & Return to Guest Mode
            </button>
          `}
        </div>
      </div>
    </div>
  `;

  // Save handle
  const saveBtn = containerEl.querySelector('#btn-save-handle');
  if (saveBtn) {
    saveBtn.onclick = () => {
      audio.play('click');
      const val = containerEl.querySelector('#input-guest-name').value;
      const updated = setGuestHandle(val);
      if (showToast) showToast(`Handle updated to @${updated.displayName}!`, 'success');
      if (onAuthChanged) onAuthChanged(updated);
      if (onClose) onClose();
    };
  }

  // Google sign in
  const googleBtn = containerEl.querySelector('#btn-google-signin');
  if (googleBtn) {
    googleBtn.onclick = async () => {
      audio.play('click');
      try {
        const u = await loginWithGoogle();
        if (showToast) showToast(`Welcome, ${u.displayName}! Cloud sync active.`, 'success');
        if (onAuthChanged) onAuthChanged(u);
        if (onClose) onClose();
      } catch (e) {
        if (showToast) showToast('Sign-in cancelled or unavailable.', 'error');
      }
    };
  }

  // Logout
  const logoutBtn = containerEl.querySelector('#btn-logout');
  if (logoutBtn) {
    logoutBtn.onclick = async () => {
      audio.play('click');
      const g = await logoutUser();
      if (showToast) showToast('Signed out to guest profile', 'info');
      if (onAuthChanged) onAuthChanged(g);
      if (onClose) onClose();
    };
  }

  // Close
  containerEl.querySelector('#btn-close-auth').onclick = () => {
    audio.play('click');
    if (onClose) onClose();
  };
}
