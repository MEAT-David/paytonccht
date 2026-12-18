type Cue = "correct" | "wrong" | "milestone" | "pass" | "miss";

let audio: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audio) audio = new Ctx();
  return audio;
}

/** Call from a tap so iOS will allow sound later, after the answer comes back. */
export function primeAudio(): void {
  const ctx = context();
  if (ctx && ctx.state === "suspended") void ctx.resume();
}

function tone(freq: number, when: number, duration: number, gainValue: number, type: OscillatorType): void {
  const ctx = context();
  if (!ctx) return;
  const start = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playCue(cue: Cue, soundOn: boolean): void {
  if (!soundOn) return;
  primeAudio();
  if (cue === "correct") {
    tone(523.25, 0, 0.12, 0.045, "sine");
    tone(659.25, 0.09, 0.16, 0.04, "sine");
    return;
  }
  if (cue === "wrong") {
    tone(196, 0, 0.16, 0.04, "triangle");
    return;
  }
  if (cue === "milestone") {
    tone(523.25, 0, 0.1, 0.04, "sine");
    tone(659.25, 0.08, 0.1, 0.04, "sine");
    tone(783.99, 0.16, 0.18, 0.04, "sine");
    return;
  }
  if (cue === "pass") {
    tone(392, 0, 0.12, 0.04, "sine");
    tone(523.25, 0.1, 0.12, 0.04, "sine");
    tone(659.25, 0.2, 0.22, 0.045, "sine");
    return;
  }
  tone(220, 0, 0.14, 0.035, "triangle");
  tone(174.61, 0.1, 0.18, 0.03, "triangle");
}

export function buzz(cue: Cue, hapticOn: boolean): void {
  if (!hapticOn || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
  if (cue === "correct") navigator.vibrate(14);
  else if (cue === "wrong") navigator.vibrate([18, 36, 18]);
  else if (cue === "milestone" || cue === "pass") navigator.vibrate([12, 28, 12, 28, 20]);
  else navigator.vibrate(24);
}

export function feedback(cue: Cue, soundOn: boolean, hapticOn: boolean): void {
  playCue(cue, soundOn);
  buzz(cue, hapticOn);
}
