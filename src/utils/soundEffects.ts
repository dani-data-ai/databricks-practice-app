// Simple sound effects using Web Audio API
class SoundEffects {
  private audioContext: AudioContext | null = null;

  constructor() {
    // Initialize AudioContext on first user interaction
    this.init();
  }

  private init() {
    if (typeof window !== 'undefined' && 'AudioContext' in window) {
      // AudioContext will be created on first sound play
    }
  }

  private getAudioContext(): AudioContext | null {
    if (!this.audioContext && typeof window !== 'undefined') {
      try {
        this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.warn('AudioContext not supported');
        return null;
      }
    }
    return this.audioContext;
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
    if (!this.shouldPlay()) return;

    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      // Envelope for smooth sound
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Sound playback failed:', e);
    }
  }

  // Success sound - pleasant ascending chord
  playSuccess() {
    setTimeout(() => this.playTone(523, 0.15), 0);   // C5
    setTimeout(() => this.playTone(659, 0.15), 50);  // E5
    setTimeout(() => this.playTone(784, 0.25), 100); // G5
  }

  // Error sound - descending tone
  playError() {
    this.playTone(220, 0.3, 'square');
  }

  // Button click - subtle pop
  playClick() {
    this.playTone(800, 0.1, 'square');
  }

  // Navigation sound - soft beep
  playNavigation() {
    this.playTone(600, 0.15);
  }

  // Test completion - celebratory sequence
  playCelebration() {
    const notes = [523, 587, 659, 698, 784, 880]; // C major scale
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2), i * 100);
    });
  }

  private enabled = true;

  // Volume control for user preference
  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled && this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private shouldPlay(): boolean {
    return this.enabled;
  }
}

export const soundEffects = new SoundEffects();