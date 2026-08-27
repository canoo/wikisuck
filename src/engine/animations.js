/**
 * WikiSuck - GSAP Animation & Particle Systems
 * Ensures smooth 60fps micro-interactions, card entrance staggers, and ambient desk particle canvas.
 */

import gsap from 'gsap';

/**
 * Animate view switching between tabs with GSAP
 */
export function animateTabTransition(prevViewEl, nextViewEl, onComplete) {
  if (!nextViewEl) return;

  const tl = gsap.timeline({
    onComplete: () => {
      if (onComplete) onComplete();
    }
  });

  if (prevViewEl && prevViewEl !== nextViewEl) {
    tl.to(prevViewEl, {
      opacity: 0,
      y: -10,
      duration: 0.15,
      ease: 'power2.in',
      onComplete: () => {
        prevViewEl.classList.remove('active');
        prevViewEl.classList.add('hidden');
      }
    });
  }

  tl.set(nextViewEl, {
    display: 'block',
    opacity: 0,
    y: 12
  });

  tl.to(nextViewEl, {
    opacity: 1,
    y: 0,
    duration: 0.25,
    ease: 'power2.out',
    onStart: () => {
      nextViewEl.classList.remove('hidden');
      nextViewEl.classList.add('active');
    }
  });

  // Stagger animate child cards if any
  const cards = nextViewEl.querySelectorAll('.grimoire-card, .tool-workbench-card, .suggestion-card');
  if (cards.length > 0) {
    tl.fromTo(
      cards,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out' },
      "-=0.15"
    );
  }
}

/**
 * Animate upvote bounce & spark
 */
export function animateUpvote(btnEl) {
  if (!btnEl) return;
  gsap.timeline()
    .to(btnEl, { scale: 1.25, rotation: -4, duration: 0.12, ease: 'back.out(2)' })
    .to(btnEl, { scale: 1, rotation: 0, duration: 0.15, ease: 'power2.out' });
}

/**
 * Animate modal entrance & exit
 */
export function animateModalOpen(modalChassisEl) {
  if (!modalChassisEl) return;
  gsap.fromTo(
    modalChassisEl,
    { opacity: 0, scale: 0.92, y: 20 },
    { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: 'back.out(1.5)' }
  );
}

/**
 * Ambient Particle Steam & Tinker Dust Canvas System
 */
export function initAmbientParticles(canvasId = 'ambient-canvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const particleCount = Math.min(30, Math.floor(width / 40)); // Lightweight

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 20;
      this.size = Math.random() * 2.5 + 1;
      this.speedY = Math.random() * 0.4 + 0.15;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.35 + 0.1;
      this.fadeSpeed = Math.random() * 0.002 + 0.001;
      this.color = Math.random() > 0.4 ? '245, 158, 11' : '6, 182, 212'; // Amber & Cyan
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.opacity -= this.fadeSpeed;
      if (this.y < 0 || this.opacity <= 0) {
        this.reset();
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = `rgba(${this.color}, 0.5)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    const p = new Particle();
    p.y = Math.random() * height; // Spread across screen initially
    particles.push(p);
  }

  let animationFrameId;
  function render() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    animationFrameId = requestAnimationFrame(render);
  }

  render();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  return () => {
    cancelAnimationFrame(animationFrameId);
  };
}
