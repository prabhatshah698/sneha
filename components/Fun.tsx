"use client";
import { useEffect, useState } from "react";
import { site } from "../config/site";
import { Fireplace, GiftBox, Snowman, Tree } from "./Art";
import { Burst, Reveal } from "./Effects";
import { Mascot } from "./Mascot";

export function Playroom() {
  const [note, setNote] = useState("Tap an ornament on the tree.");
  const [shake, setShake] = useState(0);
  const spots = [[50, 27], [40, 43], [60, 48], [31, 65], [52, 68], [70, 72]];
  return (
    <section id="play" className="bg-night px-5 py-24 text-center text-cream">
      <Reveal><h2 className="title">The Cozy Corner 🔥</h2></Reveal>
      <div className="mx-auto grid max-w-5xl items-end gap-10 md:grid-cols-3">
        <div>
          <div className="relative mx-auto w-64">
            <Tree className="w-full" />
            {spots.map(([x, y], i) => (
              <button key={i} aria-label={`Ornament ${i + 1}`} onClick={() => setNote(site.ornaments[i % site.ornaments.length])}
                className="ornament" style={{ left: `${x}%`, top: `${y}%`, background: ["#c1121f", "#ffd166", "#4aa8d8"][i % 3] }} />
            ))}
          </div>
          <p aria-live="polite" className="hand mt-3 min-h-16 text-xl text-gold">{note}</p>
        </div>
        <div>
          <Fireplace className="mx-auto w-full max-w-xs" />
          <p className="mt-3 min-h-16">Pull up a chair. The fire&apos;s warm.</p>
        </div>
        <div>
          <button onClick={() => setShake((s) => s + 1)} aria-label="Shake the snow globe" className="globe">
            <span key={shake} className={shake ? "shake block h-full" : "block h-full"}>
              <Tree className="absolute bottom-6 left-6 w-24" />
              <Snowman className="absolute right-8 bottom-6 w-16" />
              {Array.from({ length: 30 }, (_, i) => (
                <i key={i} className="globe-flake" style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${(i % 10) * 0.4}s`, animationDuration: `${shake ? 1.6 + (i % 4) * 0.4 : 4 + (i % 4)}s` }} />
              ))}
            </span>
          </button>
          <div className="mx-auto h-8 w-48 rounded-b-xl bg-[#7a4a2b]" />
          <p className="mt-3 min-h-16">Tap the globe to shake it.</p>
        </div>
      </div>
    </section>
  );
}

export function Wishes() {
  const [i, setI] = useState<number | null>(null);
  // Every wish is shown once before any repeats.
  const [queue, setQueue] = useState<number[]>([]);
  const next = () => {
    let q = queue;
    if (!q.length) {
      q = site.wishes.map((_, k) => k).filter((k) => k !== i);
      for (let k = q.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [q[k], q[r]] = [q[r], q[k]]; }
      if (!q.length) q = [0];
    }
    setI(q[0]);
    setQueue(q.slice(1));
  };
  return (
    <section id="wishes" className="bg-forest px-5 py-24 text-center">
      <Reveal><h2 className="title text-cream">The Wish Jar 🫙</h2></Reveal>
      <div aria-live="polite" className="paper mx-auto flex min-h-44 max-w-xl items-center justify-center">
        <p key={i} className="hand pop text-2xl">{i === null ? "A wish is waiting for you…" : site.wishes[i]}</p>
      </div>
      <button className="btn mt-8" onClick={next}>Get Another Christmas Wish ✨</button>
    </section>
  );
}

export function Finale() {
  const [shot, setShot] = useState(0);
  const [magic, setMagic] = useState(false);
  useEffect(() => {
    if (!magic) return;
    const t = setTimeout(() => setMagic(false), 5000);
    return () => clearTimeout(t);
  }, [magic, shot]);
  return (
    <section id="finale" className="finale relative flex min-h-svh flex-col items-center justify-center px-6 pt-24 pb-36 text-center text-cream">
      <Reveal><h2 className="script glow text-6xl sm:text-7xl">Wait... One Last Thing!</h2></Reveal>
      <Reveal><p className="mx-auto mt-8 max-w-xl text-2xl leading-relaxed">{site.finalMessage}</p></Reveal>
      <Reveal><p className="script mt-8 text-4xl text-gold sm:text-5xl">{site.finalSignOff}</p></Reveal>
      <p className="mt-4">— {site.myName}</p>
      <Mascot className="mt-6 w-48 sm:w-60" />
      <button className="btn mt-10" onClick={() => { setShot((s) => s + 1); setMagic(true); }}>Send a Little Magic ✨</button>
      {magic && (
        <div className="magic" role="status">
          <p className="script glow pop text-6xl sm:text-8xl">Magic sent to you, {site.friendName}! ✨</p>
        </div>
      )}
      <Burst shot={shot} symbols={["✨", "❄️", "🎄", "❤️", "⭐", "🎁"]} full />
    </section>
  );
}
