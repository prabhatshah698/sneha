"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "../config/site";
import { Sleigh, Tree } from "./Art";
import { Lights, Reveal, useInView } from "./Effects";
import { Mascot } from "./Mascot";

export function Hero({ onSecret }: { onSecret: () => void }) {
  const tree = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const scroll = () => { if (tree.current) tree.current.style.transform = `translateY(${Math.min(scrollY, 900) * 0.18}px)`; };
    addEventListener("scroll", scroll, { passive: true });
    return () => removeEventListener("scroll", scroll);
  }, []);
  return (
    <section id="home" className="hero relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-16 pb-24 text-center">
      <Lights />
      <Sleigh className="fly" />
      <button onClick={onSecret} aria-label="A mysterious star" className="twinkle absolute top-28 right-[8%] cursor-pointer text-4xl">⭐</button>
      {["❤️", "❄️", "💛", "❄️", "❤️", "❄️"].map((s, i) => (
        <span key={i} aria-hidden="true" className="float absolute text-2xl" style={{ left: `${6 + i * 17}%`, top: `${18 + ((i * 29) % 60)}%`, animationDelay: `${i * 0.6}s` }}>{s}</span>
      ))}
      <h1 className="script glow max-w-4xl text-6xl leading-tight break-words text-cream sm:text-8xl">Merry Christmas, {site.friendName}! ❤️</h1>
      <p className="mt-4 max-w-xl text-xl font-semibold text-gold">{site.subtitle}</p>
      <p className="mt-3 max-w-md text-cream/85">{site.greeting}</p>
      <div ref={tree} className="relative mt-4 flex items-end justify-center">
        <Tree className="w-40 sm:w-64" />
        <Mascot first={1} className="-ml-4 w-44 sm:w-60" />
      </div>
      <a href="#letter" className="btn relative mt-4">Open Your Little Letter 💌</a>
    </section>
  );
}

export function Letter() {
  const text = site.letter.replaceAll("{friend}", site.friendName);
  const chars = Array.from(text);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const [opened, setOpened] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!opened || n >= chars.length) return;
    const t = setTimeout(() => setN(n + 2), 30);
    return () => clearTimeout(t);
  }, [opened, n, chars.length]);
  return (
    <section id="letter" className="bg-forest px-5 py-24">
      <Reveal><h2 className="title text-cream">A Little Message For You 💌</h2></Reveal>
      <div ref={ref} className="mx-auto max-w-2xl">
        {!opened ? (
          <button onClick={() => setOpened(true)} className={`envelope ${seen ? "wiggle" : ""}`} aria-label="Open the envelope">
            <span className="seal">🎄</span>
            <span className="absolute inset-x-0 bottom-5 font-semibold text-night">Tap to open</span>
          </button>
        ) : (
          <div className="paper unfold">
            <p className="sr-only whitespace-pre-line">{text}</p>
            <p aria-hidden="true" className="hand whitespace-pre-wrap">
              {chars.slice(0, n).join("")}
              <span className="invisible">{chars.slice(n).join("")}</span>
            </p>
            <p className="hand mt-4 text-right">With Best Wishes,<br />{site.myName}</p>
            {n < chars.length && <button onClick={() => setN(chars.length)} className="mt-3 cursor-pointer text-sm underline">Show the whole letter</button>}
          </div>
        )}
      </div>
    </section>
  );
}


const scenes = [
  { src: "/images/images1.jpg", caption: "Hiii Sneha" },
  { src: "/images/images2.jpg", caption: "Little Treats 🍕" },
  { src: "/images/images4.jpg", caption: "Under the Stars 🌙" },
  { src: "/images/images5.jpg", caption: "Let's do Little Adventures Sneha 🗺️" },
  { src: "/images/images6.jpg", caption: "Beautiful Memories 📸 " },
  { src: "/images/images7.jpg", caption: "Christmas Magic 🎄" },
];

// const scenes = ["☕", "🍕", "🌙", "📸", "🗺️", "🎄"];

export function Gallery() {
  const [added, setAdded] = useState<{ src: string; caption: string }[]>([]);
  const [zoom, setZoom] = useState<number | null>(null);
  // const photos = [...site.photos, ...added];
  const photos = [...scenes, ...added];
  const add = (files: FileList | null) =>
    setAdded((a) => [...a, ...Array.from(files ?? []).map((f) => ({ src: URL.createObjectURL(f), caption: f.name.replace(/\.[^.]+$/, "") }))]);
  // const art = (i: number) =>
  //   photos[i].src
  //     ? <img src={photos[i].src} alt={photos[i].caption} loading="lazy" className="aspect-square w-full object-cover" />
  //     : <span className={`scene scene-${i % 3}`} role="img" aria-label="Illustration">{scenes[i % scenes.length]}</span>;
  const art = (i: number) => (
  <img
    src={photos[i].src}
    alt={photos[i].caption}
    loading="lazy"
    className="aspect-square w-full rounded-md object-cover"
  />
);
  useEffect(() => {
    if (zoom === null) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [zoom]);
  return (
    <section id="memories" className="bg-cream px-5 py-24 text-night">
      <Reveal><h2 className="title text-berry">Little Moments, Big Memories ✨</h2></Reveal>
      <div className="garland mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8">
        {photos.map((p, i) => (
          <Reveal key={i}>
            <button onClick={() => setZoom(i)} className="polaroid" style={{ rotate: `${(i % 3) * 3 - 3}deg` }}>
              {art(i)}
              <span className="hand block pt-2 text-lg leading-tight break-words">{p.caption}</span>
            </button>
          </Reveal>
        ))}
      </div>
      <label className="btn mx-auto mt-12 block w-fit cursor-pointer">
        Add our photos 📷
        <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => add(e.target.files)} />
      </label>
      <p className="mt-2 text-center text-sm opacity-70">Photos added here stay on this screen only, until you close the page.</p>
      {zoom !== null && (
        <div role="dialog" aria-modal="true" className="modal" onClick={() => setZoom(null)}>
          <div className="polaroid pop w-full max-w-md">
            {art(zoom)}
            <p className="hand py-2 text-2xl">{photos[zoom].caption}</p>
            <button autoFocus className="btn">Close</button>
          </div>
        </div>
      )}
    </section>
  );
}
