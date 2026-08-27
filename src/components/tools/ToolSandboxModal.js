/**
 * WikiSuck - Tool Sandbox Modal
 * Embeds external companion web apps (e.g. Schedule 1 Street Lab, OmniScores) within an immersive desk frame
 */

import { audio } from '../../engine/audio.js';

export function renderToolSandboxModal(containerEl, tool, onClose) {
  if (!containerEl || !tool) return;

  const url = tool.embedUrl || tool.companionUrl;

  containerEl.innerHTML = `
    <div class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 pointer-events-auto">
      <div class="modal-chassis w-full max-w-6xl h-[92vh] flex flex-col p-4 sm:p-5 relative animate-scale-up">
        <!-- Rivets -->
        <div class="rivet rivet-tl"></div>
        <div class="rivet rivet-tr"></div>
        <div class="rivet rivet-bl"></div>
        <div class="rivet rivet-br"></div>

        <!-- Frame Top Bar -->
        <div class="flex items-center justify-between border-b border-amber-500/20 pb-3 mb-3 flex-shrink-0">
          <div class="flex items-center gap-3">
            <span class="text-2xl">${tool.icon || '🚀'}</span>
            <div>
              <h2 class="font-display font-bold text-base sm:text-lg grad-brass-text">${tool.title}</h2>
              <p class="text-[11px] text-brass-light/70 font-mono">${url}</p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <!-- Open In New Tab -->
            <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-dark-brass text-xs py-1.5 px-3 flex items-center gap-1" title="Open in External Tab">
              <span>↗</span>
              <span class="hidden sm:inline">New Tab</span>
            </a>

            <!-- Reload Iframe -->
            <button id="btn-reload-sandbox" class="btn-dark-brass text-xs py-1.5 px-2.5" title="Reload Frame">
              🔄
            </button>

            <!-- Close Modal -->
            <button id="btn-close-sandbox" class="btn-brass text-xs py-1.5 px-3" title="Close Sandbox">
              ✕
            </button>
          </div>
        </div>

        <!-- Embedded Iframe Sandbox Container -->
        <div class="sandbox-frame-wrapper flex-1 relative rounded-xl overflow-hidden bg-black border border-amber-500/30">
          <iframe 
            id="sandbox-iframe" 
            src="${url}" 
            title="${tool.title}"
            allow="clipboard-write; accelerometer; autoplay; camera; gyroscope; payment" 
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
            class="w-full h-full border-0"
          ></iframe>
        </div>
      </div>
    </div>
  `;

  // Reload iframe
  const reloadBtn = containerEl.querySelector('#btn-reload-sandbox');
  if (reloadBtn) {
    reloadBtn.onclick = () => {
      audio.play('click');
      const iframe = containerEl.querySelector('#sandbox-iframe');
      if (iframe) iframe.src = url;
    };
  }

  // Close
  containerEl.querySelector('#btn-close-sandbox').onclick = () => {
    audio.play('click');
    if (onClose) onClose();
  };
}
