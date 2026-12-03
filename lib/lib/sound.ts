// 効果音: 音声ファイルを使わず、Web Audioでその場で合成する。
// ブラウザの自動再生制限のため、必ずユーザーの操作(ボタンを押す等)の流れで呼ぶこと。
const MUTE_KEY = "vg-muted";

let ctx: AudioContext | null = null;

export function isMuted(): boolean {
  try { return localStorage.getItem(MUTE_KEY) === "1"; } catch { return false; }
}

export function setMuted(m: boolean) {
  try { localStorage.setItem(MUTE_KEY, m ? "1" : "0"); } catch { /* 無視 */ }
}

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch { return null; }
}

// 短い音1つ。atは現在時刻からの遅れ(秒)、freq→freqEndへ滑らかに変化させる
function tone(freq: number, at: number, dur: number, type: OscillatorType = "sine", vol = 0.2, freqEnd?: number) {
  const a = ac(); if (!a) return;
  const t0 = a.currentTime + at;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(t0); o.stop(t0 + dur + 0.05);
}

// ノイズ(カチャッ、ポンッ等の打撃音用)
function noise(at: number, dur: number, vol = 0.15, freq = 1800) {
  const a = ac(); if (!a) return;
  const t0 = a.currentTime + at;
  const len = Math.max(1, Math.floor(a.sampleRate * dur));
  const buf = a.createBuffer(1, len, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = a.createBufferSource(); src.buffer = buf;
  const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 0.9;
  const g = a.createGain(); g.gain.value = vol;
  src.connect(f).connect(g).connect(a.destination);
  src.start(t0);
}

const ready = () => !isMuted() && ac() !== null;

// ガチャを回す: 1.2秒のシェイクに合わせてカチャカチャ鳴らす
export function playSpin() {
  if (!ready()) return;
  for (let i = 0; i < 9; i++) {
    noise(i * 0.13, 0.05, 0.10, 1200 + Math.random() * 900);
    tone(180 + Math.random() * 60, i * 0.13, 0.05, "square", 0.03);
  }
}

// カプセルが開く: ポンッ
export function playPop() {
  if (!ready()) return;
  tone(520, 0, 0.14, "sine", 0.25, 140);
  noise(0, 0.06, 0.18, 900);
}

// 結果が出る: キラーンという上昇アルペジオ
export function playReveal() {
  if (!ready()) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.07, 0.35, "triangle", 0.16));
  tone(1567.98, 0.3, 0.4, "sine", 0.06);
}

// 10連の結果が出る: ポンッ+短いアルペジオ
export function playTen() {
  if (!ready()) return;
  tone(520, 0, 0.14, "sine", 0.22, 140);
  [523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.12 + i * 0.06, 0.3, "triangle", 0.14));
}

// ゴール達成: 小さいファンファーレ(登場音と重ならないよう少し遅らせる)
export function playFanfare() {
  if (!ready()) return;
  const base = 0.4;
  [523.25, 523.25, 523.25, 659.25].forEach((f, i) => tone(f, base + i * 0.11, 0.16, "square", 0.07));
  tone(783.99, base + 0.44, 0.35, "square", 0.08);
  tone(1046.5, base + 0.44, 0.4, "triangle", 0.12);
}
