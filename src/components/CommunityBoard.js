/**
 * WikiSuck - Public Community Suggestion Board
 * Simple Upvote-Only Ranking System for community requested tools & game companions
 */

import { INITIAL_REQUESTS } from '../data/communityRequests.js';
import { getCustomSuggestions, hasUpvoted, upvoteRequest, submitSuggestion, getCurrentUser } from '../engine/firebase.js';
import { audio } from '../engine/audio.js';
import { animateUpvote } from '../engine/animations.js';

export function renderCommunityBoard(containerEl, onOpenSubmitModal, showToast) {
  if (!containerEl) return;

  const render = () => {
    // Combine initial seed requests with user submitted custom requests
    const customList = getCustomSuggestions();
    const allRequests = [...customList, ...INITIAL_REQUESTS];

    // Sort by upvotes descending (Simple upvote-only rank)
    allRequests.sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));

    containerEl.innerHTML = `
      <!-- Community Board Header -->
      <div class="desk-panel p-4 sm:p-5 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-xl sm:text-2xl font-display font-bold grad-brass-text">Public Suggestion Board</h2>
            <span class="badge-cyan text-xs">Upvote Only</span>
          </div>
          <p class="text-xs sm:text-sm text-brass-light/80 mt-0.5">
            Vote for the next game companions to be developed. High-ranked requests get built first!
          </p>
        </div>

        <button id="btn-open-suggest-modal" class="btn-brass text-xs sm:text-sm py-2 px-5 shadow-lg flex items-center gap-2">
          <span>💡</span>
          <span>Suggest a Game Tool</span>
        </button>
      </div>

      <!-- Request Cards List -->
      <div class="space-y-4">
        ${allRequests.map((req, idx) => {
          const isUpvoted = hasUpvoted(req.id);
          const rank = idx + 1;
          const statusBadge = req.status === 'in_dev' 
            ? `<span class="badge-cyan">🛠️ IN ACTIVE DEV</span>`
            : req.status === 'completed' 
              ? `<span class="badge-emerald">✅ SHIPPED</span>`
              : `<span class="badge-steampunk">🗳️ VOTING OPEN</span>`;

          return `
            <div class="grimoire-card p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 suggestion-card" data-request-id="${req.id}">
              <!-- Left: Rank & Info -->
              <div class="flex items-start gap-3 sm:gap-4 flex-1">
                <!-- Rank Pill -->
                <div class="w-8 h-8 rounded-lg bg-slate-950/80 border ${rank === 1 ? 'border-yellow-400 text-yellow-300' : rank <= 3 ? 'border-amber-500/60 text-amber-300' : 'border-slate-800 text-slate-400'} flex items-center justify-center font-mono font-bold text-xs sm:text-sm flex-shrink-0 shadow-inner">
                  #${rank}
                </div>

                <!-- Details -->
                <div class="space-y-1">
                  <div class="flex items-center gap-2 flex-wrap">
                    <h3 class="font-display font-bold text-base text-amber-100">${req.title}</h3>
                    ${statusBadge}
                  </div>
                  <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    ${req.description}
                  </p>
                  <div class="flex items-center gap-3 text-[11px] text-slate-400 font-mono pt-1">
                    <span>🎮 Game: <strong class="text-amber-300">${req.game}</strong></span>
                    <span>•</span>
                    <span>Requested by: <strong class="text-slate-200">@${req.requestedBy || 'Tinkerer'}</strong></span>
                  </div>
                </div>
              </div>

              <!-- Right: Simple Upvote-Only Button -->
              <div class="flex items-center gap-3 sm:flex-col sm:items-end flex-shrink-0 w-full sm:w-auto justify-between sm:justify-center pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                <button 
                  class="btn-upvote ${isUpvoted ? 'upvoted' : ''}" 
                  data-req-id="${req.id}" 
                  title="${isUpvoted ? 'You have upvoted this request' : 'Click to upvote'}">
                  <svg class="w-4 h-4 transition-transform" fill="${isUpvoted ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7"></path>
                  </svg>
                  <span class="font-mono font-bold text-sm upvote-count">${req.upvotes || 0}</span>
                  <span class="text-xs font-sans">${isUpvoted ? 'Upvoted' : 'Vote'}</span>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Anti-Fandom & Independent Wiki Alliance FAQ -->
      <div class="mt-10 desk-panel p-6 sm:p-8 space-y-6">
        <div class="flex items-center gap-3 border-b border-amber-500/20 pb-4">
          <span class="text-3xl">🛡️</span>
          <div>
            <h3 class="text-xl sm:text-2xl font-display font-bold grad-brass-text">The Anti-Fandom Manifesto & Indie Wiki Alliance</h3>
            <p class="text-xs sm:text-sm text-brass-light/80">Why WikiSuck exists and how we support community-owned wikis.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- FAQ 1: The Name & Stance -->
          <div class="bg-slate-950/60 p-5 rounded-xl border border-slate-800 space-y-2">
            <h4 class="font-display font-bold text-amber-200 text-sm flex items-center gap-2">
              <span>⚔️</span>
              <span>Why the name "WikiSuck"? Do you hate all wikis?</span>
            </h4>
            <p class="text-xs text-slate-300 leading-relaxed">
              Not at all! We <strong>love</strong> great independent wikis (like the official <a href="https://minecraft.wiki" target="_blank" class="text-cyan-300 underline">Minecraft Wiki</a>, <a href="https://oldschool.runescape.wiki" target="_blank" class="text-cyan-300 underline">OSRS Wiki</a>, and <a href="https://terraria.wiki.gg" target="_blank" class="text-cyan-300 underline">Terraria Wiki.gg</a>). What sucks is the <strong>corporate Fandom monopoly</strong>—cluttered with intrusive auto-playing video ads, popups, and slow text walls.
            </p>
          </div>

          <!-- FAQ 2: What WikiSuck Builds -->
          <div class="bg-slate-950/60 p-5 rounded-xl border border-slate-800 space-y-2">
            <h4 class="font-display font-bold text-cyan-200 text-sm flex items-center gap-2">
              <span>🧪</span>
              <span>How does WikiSuck help?</span>
            </h4>
            <p class="text-xs text-slate-300 leading-relaxed">
              Rather than duplicating thousands of text pages, WikiSuck focuses on <strong>interactive gaming companions, drop chance simulators, turn timers, recipe solvers, and live tools</strong> that enhance your gameplay with zero ads and instant load speeds.
            </p>
          </div>
        </div>

        <!-- Recommended Anti-Fandom Tools -->
        <div class="bg-gradient-to-r from-amber-950/40 via-slate-900 to-cyan-950/40 p-5 rounded-xl border border-amber-500/30 space-y-3">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <h4 class="font-display font-bold text-amber-100 text-sm flex items-center gap-2">
              <span>🚀</span>
              <span>Recommended Weapons Against Bloatware Wikis</span>
            </h4>
            <span class="text-[11px] font-mono text-amber-400">Must-Have Browser Addons</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div class="p-3 bg-slate-950/80 rounded-lg border border-slate-800">
              <strong class="text-xs text-cyan-300 block mb-1">Indie Wiki Buddy</strong>
              <p class="text-[11px] text-slate-300 mb-2">Automatically redirects search results & Fandom links to official independent game wikis.</p>
              <a href="https://getindiewiki.com/" target="_blank" rel="noopener noreferrer" class="text-[11px] font-mono text-amber-300 hover:underline">getindiewiki.com &rarr;</a>
            </div>
            <div class="p-3 bg-slate-950/80 rounded-lg border border-slate-800">
              <strong class="text-xs text-amber-300 block mb-1">Redirector (Extension)</strong>
              <p class="text-[11px] text-slate-300 mb-2">Create custom auto-redirect rules from outdated Fandom domains to modern community wikis.</p>
              <span class="text-[11px] font-mono text-slate-400">Available on Chrome & Firefox</span>
            </div>
            <div class="p-3 bg-slate-950/80 rounded-lg border border-slate-800">
              <strong class="text-xs text-emerald-300 block mb-1">BreezeWiki</strong>
              <p class="text-[11px] text-slate-300 mb-2">Ad-free, lightweight front-end for Fandom when no independent wiki alternative exists yet.</p>
              <a href="https://breezewiki.com/" target="_blank" rel="noopener noreferrer" class="text-[11px] font-mono text-emerald-300 hover:underline">breezewiki.com &rarr;</a>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind Upvote Buttons (Simple Upvote-Only logic)
    const upvoteBtns = containerEl.querySelectorAll('.btn-upvote');
    upvoteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const reqId = btn.getAttribute('data-req-id');
        if (hasUpvoted(reqId)) {
          audio.play('click');
          if (showToast) showToast('You already upvoted this companion request!', 'info');
          return;
        }

        audio.play('bell');
        animateUpvote(btn);

        const res = await upvoteRequest(reqId);
        if (res.success) {
          // Increment locally in current lists
          const item = allRequests.find(r => r.id === reqId);
          if (item) item.upvotes = (item.upvotes || 0) + 1;
          if (showToast) showToast('⚡ Vote registered! Ranked on public board.', 'success');
          render();
        }
      });
    });

    // Bind Open Suggestion Modal Button
    const openSuggestBtn = containerEl.querySelector('#btn-open-suggest-modal');
    if (openSuggestBtn) {
      openSuggestBtn.addEventListener('click', () => {
        audio.play('click');
        if (onOpenSubmitModal) onOpenSubmitModal(render);
      });
    }
  };

  render();
}
