class SoundManager {
  private ctx: AudioContext | null = null;

  private getCtx(): AudioContext {
    if (!this.ctx) this.ctx = new AudioContext();
    return this.ctx;
  }

  // Play a tone with given frequency, duration, and type
  private playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.3) {
    try {
      const ctx = this.getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.value = volume;
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {}
  }

  // Correct answer - happy ascending ding
  correct() {
    this.playTone(523, 0.15, 'sine', 0.3); // C5
    setTimeout(() => this.playTone(659, 0.15, 'sine', 0.3), 100); // E5
    setTimeout(() => this.playTone(784, 0.3, 'sine', 0.3), 200); // G5
  }

  // Incorrect answer - descending buzz
  incorrect() {
    this.playTone(300, 0.15, 'square', 0.15);
    setTimeout(() => this.playTone(250, 0.3, 'square', 0.15), 150);
  }

  // Timer tick - subtle click for last 3 seconds
  tick() {
    this.playTone(1000, 0.05, 'sine', 0.15);
  }

  // Time's up - buzzer
  timeUp() {
    this.playTone(200, 0.5, 'sawtooth', 0.2);
  }

  // Round start - fanfare
  roundStart() {
    this.playTone(392, 0.15, 'sine', 0.25); // G4
    setTimeout(() => this.playTone(523, 0.15, 'sine', 0.25), 150); // C5
    setTimeout(() => this.playTone(659, 0.15, 'sine', 0.25), 300); // E5
    setTimeout(() => this.playTone(784, 0.4, 'sine', 0.3), 450); // G5
  }

  // Mystery box select - suspenseful
  boxSelect() {
    this.playTone(440, 0.2, 'sine', 0.2);
    setTimeout(() => this.playTone(466, 0.2, 'sine', 0.2), 200);
    setTimeout(() => this.playTone(494, 0.2, 'sine', 0.2), 400);
  }

  // Prize reveal - big fanfare or sad trombone depending on good/bad
  prizeRevealGood() {
    this.playTone(523, 0.15, 'sine', 0.3);
    setTimeout(() => this.playTone(659, 0.15, 'sine', 0.3), 100);
    setTimeout(() => this.playTone(784, 0.15, 'sine', 0.3), 200);
    setTimeout(() => this.playTone(1047, 0.5, 'sine', 0.35), 300);
  }

  prizeRevealBad() {
    this.playTone(392, 0.3, 'sine', 0.2);
    setTimeout(() => this.playTone(370, 0.3, 'sine', 0.2), 300);
    setTimeout(() => this.playTone(349, 0.3, 'sine', 0.2), 600);
    setTimeout(() => this.playTone(330, 0.6, 'sine', 0.25), 900);
  }

  // Countdown beep (3, 2, 1 in show open)
  countdownBeep() {
    this.playTone(880, 0.1, 'sine', 0.25);
  }

  // Game start GO!
  gameStart() {
    this.playTone(523, 0.1, 'sine', 0.3);
    setTimeout(() => this.playTone(784, 0.1, 'sine', 0.3), 80);
    setTimeout(() => this.playTone(1047, 0.4, 'triangle', 0.35), 160);
  }

  // Perfect score celebration
  perfectScore() {
    const notes = [523, 587, 659, 698, 784, 880, 988, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.15, 'sine', 0.2), i * 80);
    });
  }
}

export const sounds = new SoundManager();
