// Music-box "Jingle Bells" (public domain, 1857) made with Web Audio,
// or your own file when `url` is set.
const E = 659.25, G = 783.99, C = 523.25, D = 587.33, F = 698.46;
const tune: [number, number][] = [
  [E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],
  [F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[E,1],[D,1],[D,1],[E,1],[D,2],[G,2],
];

export function createPlayer(url: string) {
  if (url) {
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0.5;
    return { play: () => audio.play(), pause: () => audio.pause() };
  }
  let ctx: AudioContext | null = null;
  let timer: ReturnType<typeof setTimeout>;
  const loop = () => {
    if (!ctx) return;
    let at = ctx.currentTime + 0.05;
    for (const [freq, beats] of tune) {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.12, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + beats * 0.28 + 0.25);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + beats * 0.28 + 0.3);
      at += beats * 0.28;
    }
    timer = setTimeout(loop, (at - ctx.currentTime + 0.8) * 1000);
  };
  return {
    play: async () => { ctx = new AudioContext(); await ctx.resume(); loop(); },
    pause: () => { clearTimeout(timer); void ctx?.close(); ctx = null; },
  };
}
