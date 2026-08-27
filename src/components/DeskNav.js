/**
 * WikiSuck - Workstation Navigation Tab Bar
 * Mechanical slider tabs with tactile sound effects
 */

import { audio } from '../engine/audio.js';

export function renderDeskNav(containerEl, activeTab, onTabChange) {
  if (!containerEl) return;

  const tabs = [
    { id: 'codex', label: 'The Codex', icon: '📖', subtitle: 'Zero-Bloat Games' },
    { id: 'toolchest', label: 'Tool Chest', icon: '🧰', subtitle: 'Hosted Companions' },
    { id: 'community', label: 'Suggestion Board', icon: '🗳️', subtitle: 'Upvote & Request' },
    { id: 'guild', label: 'Dev Guild', icon: '⚡', subtitle: 'GitHub & Host' }
  ];

  containerEl.className = 'flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 border-b border-amber-500/20';
  containerEl.innerHTML = tabs.map(tab => `
    <button 
      class="desk-tab flex-1 min-w-[140px] sm:min-w-[180px] ${activeTab === tab.id ? 'active' : ''}" 
      data-tab="${tab.id}">
      <span class="text-lg">${tab.icon}</span>
      <div class="text-left">
        <div class="text-sm font-bold leading-none">${tab.label}</div>
        <div class="text-[10px] text-brass-light/60 font-sans mt-0.5">${tab.subtitle}</div>
      </div>
    </button>
  `).join('');

  // Attach click listeners
  const tabButtons = containerEl.querySelectorAll('.desk-tab');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      if (targetTab !== activeTab) {
        audio.play('gear');
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (onTabChange) onTabChange(targetTab);
      }
    });
  });
}
