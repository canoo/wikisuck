/**
 * WikiSuck - Web Audio API Synthesizer Engine
 * Generates tactile mechanical clicks, steam releases, dial notches, and dice rattle effects
 */

class SteampunkAudioEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.volume = 0.4;
    
    // Load mute preference from storage
    try {
      this.isMuted = localStorage.getItem('wikisuck_muted') === 'true';
    } catch (e) {
      this.isMuted = false;
    }
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem('wikisuck_muted', this.isMuted.toString());
    } catch (e) {}
    return this.isMuted;
  }

  play(type = 'click') {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const gainNode = this.ctx.createGain();
      gainNode.connect(this.ctx.destination);
      gainNode.gain.setValueAtTime(this.volume, now);

      switch (type) {
        case 'click':
        case 'toggle': {
          // Sharp mechanical brass switch snap
          const osc = this.ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(800, now);
          osc.frequency.exponentialRampToValueAtTime(120, now + 0.04);
          
          gainNode.gain.setValueAtTime(this.volume * 0.7, now);
          gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

          osc.connect(gainNode);
          osc.start(now);
          osc.stop(now + 0.04);
          break;
        }

        case 'gear': {
          // Clockwork gear tick
          const osc = this.ctx.createOscillator();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(450, now);
          osc.frequency.exponentialRampToValueAtTime(80, now + 0.03);

          gainNode.gain.setValueAtTime(this.volume * 0.5, now);
          gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

          osc.connect(gainNode);
          osc.start(now);
          osc.stop(now + 0.03);
          break;
        }

        case 'steam': {
          // Soft steam hiss burst (white noise buffer)
          const bufferSize = this.ctx.sampleRate * 0.25;
          const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }

          const noise = this.ctx.createBufferSource();
          noise.buffer = buffer;

          // Bandpass filter for hiss
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(2400, now);
          filter.Q.setValueAtTime(1.5, now);

          gainNode.gain.setValueAtTime(0.01, now);
          gainNode.gain.linearRampToValueAtTime(this.volume * 0.35, now + 0.05);
          gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

          noise.connect(filter);
          filter.connect(gainNode);
          noise.start(now);
          noise.stop(now + 0.25);
          break;
        }

        case 'dice': {
          // Dice rolling clatter
          for (let i = 0; i < 4; i++) {
            const clackTime = now + i * 0.04;
            const osc = this.ctx.createOscillator();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(320 + Math.random() * 200, clackTime);
            osc.frequency.exponentialRampToValueAtTime(90, clackTime + 0.03);

            const clackGain = this.ctx.createGain();
            clackGain.connect(this.ctx.destination);
            clackGain.gain.setValueAtTime(this.volume * (0.6 - i * 0.1), clackTime);
            clackGain.gain.exponentialRampToValueAtTime(0.001, clackTime + 0.03);

            osc.connect(clackGain);
            osc.start(clackTime);
            osc.stop(clackTime + 0.03);
          }
          break;
        }

        case 'bell':
        case 'success': {
          // Resonant brass chime / upvote bell
          const osc1 = this.ctx.createOscillator();
          const osc2 = this.ctx.createOscillator();
          osc1.type = 'sine';
          osc2.type = 'triangle';
          osc1.frequency.setValueAtTime(587.33, now); // D5
          osc2.frequency.setValueAtTime(880, now);    // A5

          gainNode.gain.setValueAtTime(this.volume * 0.6, now);
          gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

          osc1.connect(gainNode);
          osc2.connect(gainNode);
          osc1.start(now);
          osc2.start(now);
          osc1.stop(now + 0.6);
          osc2.stop(now + 0.6);
          break;
        }

        case 'alarm': {
          // Tachometer / countdown timer alarm
          const osc = this.ctx.createOscillator();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.setValueAtTime(440, now + 0.1);
          osc.frequency.setValueAtTime(880, now + 0.2);

          gainNode.gain.setValueAtTime(this.volume * 0.8, now);
          gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

          osc.connect(gainNode);
          osc.start(now);
          osc.stop(now + 0.35);
          break;
        }

        default:
          break;
      }
    } catch (e) {
      // Ignore audio synthesis errors on autoplay policies
    }
  }
}

export const audio = new SteampunkAudioEngine();
