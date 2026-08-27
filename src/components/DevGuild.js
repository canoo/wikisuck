/**
 * WikiSuck - Developer Guild & Open Source Lab
 * Dedicated hub to recruit developers, provide API specs, and link GitHub repo
 */

import { audio } from '../engine/audio.js';

export function renderDevGuild(containerEl, onOpenSubmitToolModal) {
  if (!containerEl) return;

  containerEl.innerHTML = `
    <!-- Guild Banner -->
    <div class="desk-panel p-6 sm:p-8 mb-8 text-center relative overflow-hidden">
      <div class="max-w-3xl mx-auto space-y-4 relative z-10">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono">
          <span>⚡ OPEN-SOURCE TINKER GUILD</span>
        </div>
        <h2 class="text-2xl sm:text-4xl font-display font-black grad-brass-text tracking-wide">
          Calling All Free Devs & Game Tool Makers
        </h2>
        <p class="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
          Fandom wikis are bloated, ad-ridden, and slow. <strong>WikiSuck</strong> (<a href="https://wikisuck.schedule1.codelogiic.com/" target="_blank" class="text-cyan-300 underline font-mono">wikisuck.schedule1.codelogiic.com</a>) is built to be the open, lightning-fast home for companion apps, calculators, interactive maps, and zero-bloat game matrices.
        </p>
        <div class="flex items-center justify-center gap-3 sm:gap-4 pt-2 flex-wrap">
          <a href="https://github.com/canoo/wikisuck" target="_blank" rel="noopener noreferrer" class="btn-brass text-sm py-2.5 px-6 flex items-center gap-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            <span>GitHub: canoo/wikisuck</span>
          </a>
          <button id="btn-submit-tool-guild" class="btn-dark-brass text-sm py-2.5 px-6">
            🚀 Submit Your Game Companion
          </button>
        </div>
      </div>
    </div>

    <!-- 3 Pillars of Contribution -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="grimoire-card p-6 space-y-3">
        <div class="w-12 h-12 rounded-xl bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-2xl">
          🌐
        </div>
        <h3 class="font-display font-bold text-lg text-amber-200">1. Host Your Own App</h3>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Already built a companion tool (on Cloudflare Workers, Vercel, or GitHub Pages)? Embed or list it seamlessly in WikiSuck with zero hosting lock-in.
        </p>
      </div>

      <div class="grimoire-card p-6 space-y-3">
        <div class="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-2xl">
          🛠️
        </div>
        <h3 class="font-display font-bold text-lg text-cyan-200">2. Pick Up Community Votes</h3>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Check the Public Suggestion Board to find what gamers actually want. Build high-demand tools and get featured as the creator.
        </p>
      </div>

      <div class="grimoire-card p-6 space-y-3">
        <div class="w-12 h-12 rounded-xl bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-2xl">
          📜
        </div>
        <h3 class="font-display font-bold text-lg text-purple-200">3. Zero-Bloat Guidelines</h3>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Keep it fast, keyboard friendly, responsive, and ad-free. Provide instant gaming value in under 2 seconds load time.
        </p>
      </div>
    </div>

    <!-- Companion Tool JSON Specification & Embedding Guide -->
    <div class="desk-panel p-6">
      <div class="flex items-center justify-between mb-4 border-b border-amber-500/20 pb-3">
        <h3 class="font-display font-bold text-lg text-amber-100 flex items-center gap-2">
          <span>📦</span>
          <span>Companion Tool Integration Spec</span>
        </h3>
        <span class="text-xs font-mono text-slate-400">src/data/tools.js</span>
      </div>

      <p class="text-xs sm:text-sm text-slate-300 mb-4">
        To add your tool to the WikiSuck Tool Chest, simply submit a Pull Request adding your tool object to the directory:
      </p>

      <pre class="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-amber-300 overflow-x-auto"><code>{
  id: 'my_game_companion',
  title: 'Monster Hunter Weakness Matrix',
  game: 'Monster Hunter Wilds',
  category: 'Action RPG Utility',
  icon: '🐉',
  badge: 'Community Verified',
  description: 'Interactive elemental hitzone calculator and carve drops.',
  toolType: 'sandbox', // 'sandbox' for external web apps, or 'native'
  embedUrl: 'https://my-mh-tool.dev/',
  actionText: 'Launch Hunter Matrix'
}</code></pre>
    </div>
  `;

  // Bind Submit Tool Button
  const submitBtn = containerEl.querySelector('#btn-submit-tool-guild');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      audio.play('click');
      if (onOpenSubmitToolModal) onOpenSubmitToolModal();
    });
  }
}
