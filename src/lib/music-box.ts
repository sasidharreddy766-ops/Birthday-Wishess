/**
 * Gentle Web Audio API music-box synthesizer playing a soft lullaby/birthday
 * chime loop without needing any external MP3 files.
 */
class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private isPlaying = false;
  private noteIndex = 0;
  private volume = 0.75;

  setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
  }

  // Soft "Happy Birthday" notes in F major (freq Hz, duration ms)
  private readonly melody: Array<[number, number]> = [
    [261.63, 380], // C4
    [261.63, 240], // C4
    [293.66, 550], // D4
    [261.63, 550], // C4
    [349.23, 550], // F4
    [329.63, 950], // E4
    [261.63, 380], // C4
    [261.63, 240], // C4
    [293.66, 550], // D4
    [261.63, 550], // C4
    [392.0, 550], // G4
    [349.23, 950], // F4
    [261.63, 380], // C4
    [261.63, 240], // C4
    [523.25, 550], // C5
    [440.0, 550], // A4
    [349.23, 550], // F4
    [329.63, 550], // E4
    [293.66, 950], // D4
    [466.16, 380], // Bb4
    [466.16, 240], // Bb4
    [440.0, 550], // A4
    [349.23, 550], // F4
    [392.0, 550], // G4
    [349.23, 1050], // F4
  ];

  start() {
    if (this.isPlaying || typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    this.isPlaying = true;
    this.scheduleNext();
  }

  private scheduleNext() {
    if (!this.isPlaying || !this.ctx) return;
    const [freq, dur] = this.melody[this.noteIndex % this.melody.length];
    this.playChime(freq, dur / 1000);
    this.noteIndex += 1;
    this.timer = setTimeout(() => this.scheduleNext(), dur);
  }

  private playChime(freq: number, durationSec: number) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    const peak = Math.max(0.002, 0.1 * this.volume);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.3);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

export const musicBox = new MusicBoxPlayer();
