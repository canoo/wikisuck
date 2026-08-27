/**
 * WikiSuck - Master Application Controller
 * Zero-Bloat Anti-Fandom Game Companion & Neo-Steampunk Tinker Workshop Hub
 */

import { renderDeskHeader } from './components/DeskHeader.js';
import { renderDeskNav } from './components/DeskNav.js';
import { renderGameCodex } from './components/GameCodex.js';
import { renderToolChest } from './components/ToolChest.js';
import { renderCommunityBoard } from './components/CommunityBoard.js';
import { renderDevGuild } from './components/DevGuild.js';
import { renderCheatsheetModal } from './components/CheatsheetModal.js';
import { renderAuthModal } from './components/AuthModal.js';
import { renderSubmitModal } from './components/SubmitModal.js';

import { renderBoardGameTimer } from './components/tools/BoardGameTimer.js';
import { renderRecipeMatrix } from './components/tools/RecipeMatrix.js';
import { renderRaidTachometer } from './components/tools/RaidTachometer.js';
import { renderDropCalculator } from './components/tools/DropCalculator.js';
import { renderToolSandboxModal } from './components/tools/ToolSandboxModal.js';

import { initAmbientParticles, animateTabTransition, animateToastEntrance, initNixiePulse, triggerGlitchBurst } from './engine/animations.js';
import { getSavedTheme, saveTheme } from './engine/storage.js';
import { subscribeAuthState } from './engine/firebase.js';
import { audio } from './engine/audio.js';

// Application State
const state = {
  activeTab: 'codex', // 'codex' | 'toolchest' | 'community' | 'guild'
  currentUser: null
};

// Toast Notification Helper
export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'steampunk-toast';
  
  const icon = type === 'success' ? '⚡' : type === 'error' ? '⚠️' : '🔔';
  toast.innerHTML = `
    <span class="text-lg">${icon}</span>
    <span class="flex-1">${message}</span>
  `;

  container.appendChild(toast);
  animateToastEntrance(toast);

  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Modal Mount Helpers
const modalContainer = document.getElementById('modal-container');

function closeModal() {
  if (modalContainer) {
    modalContainer.innerHTML = '';
  }
}

function openCheatsheet(game) {
  renderCheatsheetModal(modalContainer, game, launchCompanionForGame, closeModal, showToast);
}

function launchCompanionForGame(game) {
  if (game.companionUrl) {
    renderToolSandboxModal(modalContainer, {
      title: game.title + ' Companion',
      embedUrl: game.companionUrl,
      icon: game.icon
    }, closeModal);
  } else {
    showToast(`Opening interactive tools for ${game.title}`, 'info');
    switchTab('toolchest');
  }
}

function launchTool(tool) {
  if (tool.toolType === 'sandbox') {
    renderToolSandboxModal(modalContainer, tool, closeModal);
  } else {
    switch (tool.componentKey) {
      case 'board_game_timer':
        renderBoardGameTimer(modalContainer, closeModal);
        break;
      case 'recipe_matrix':
        renderRecipeMatrix(modalContainer, closeModal);
        break;
      case 'raid_tachometer':
        renderRaidTachometer(modalContainer, closeModal);
        break;
      case 'drop_calculator':
        renderDropCalculator(modalContainer, closeModal);
        break;
      default:
        showToast('Launching tool...', 'info');
        break;
    }
  }
}

function openAuth() {
  renderAuthModal(modalContainer, (user) => {
    state.currentUser = user;
    renderHeader();
  }, closeModal, showToast);
}

function openSubmitSuggestion(onSuccess) {
  renderSubmitModal(modalContainer, () => {
    if (onSuccess) onSuccess();
  }, closeModal, showToast);
}

// View Routing & Rendering
function switchTab(newTab) {
  if (state.activeTab === newTab) return;

  const prevEl = document.getElementById(`view-${state.activeTab}`);
  const nextEl = document.getElementById(`view-${newTab}`);

  state.activeTab = newTab;
  renderNav();
  renderActiveViewContent();

  animateTabTransition(prevEl, nextEl);
}

function renderHeader() {
  const headerEl = document.getElementById('desk-header');
  renderDeskHeader(headerEl, openAuth);
}

function renderNav() {
  const navEl = document.getElementById('desk-nav');
  renderDeskNav(navEl, state.activeTab, switchTab);
}

function renderActiveViewContent() {
  const codexEl = document.getElementById('view-codex');
  const toolchestEl = document.getElementById('view-toolchest');
  const communityEl = document.getElementById('view-community');
  const guildEl = document.getElementById('view-guild');

  if (state.activeTab === 'codex') {
    renderGameCodex(codexEl, openCheatsheet, launchCompanionForGame);
  } else if (state.activeTab === 'toolchest') {
    renderToolChest(toolchestEl, launchTool);
  } else if (state.activeTab === 'community') {
    renderCommunityBoard(communityEl, openSubmitSuggestion, showToast);
  } else if (state.activeTab === 'guild') {
    renderDevGuild(guildEl, openSubmitSuggestion);
  }
}

// Master Initialization
function init() {
  // Apply saved theme
  const initialTheme = getSavedTheme();
  saveTheme(initialTheme);

  // Initialize Ambient Steam Particles
  initAmbientParticles('ambient-canvas');

  // Render Core UI
  renderHeader();
  renderNav();
  renderActiveViewContent();

  // Initialize GSAP Nixie Pulse
  initNixiePulse('nixie-clock');

  // Subscribe to Firebase Auth
  subscribeAuthState((user) => {
    state.currentUser = user;
    renderHeader();
  });

  // Home Brand Click
  const homeBtn = document.getElementById('btn-brand-home');
  if (homeBtn) {
    homeBtn.onclick = () => {
      audio.play('click');
      triggerGlitchBurst(homeBtn);
      switchTab('codex');
    };
  }
}

// Boot on DOM ready
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
