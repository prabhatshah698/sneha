"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "../config/site";
import { createPlayer } from "../lib/music";
import { CatchGame, Lanterns, ScratchCard, ScrollSanta } from "./Magic";
import { Bouquet } from "./Bouquet";
import { CursorSparkles, Snow } from "./Effects";
import { Entrance } from "./Opening";
import { Gallery, Hero, Letter } from "./Story";
import { Finale, Gifts, Playroom, Wishes } from "./Fun";

export default function Experience() {
  const [entered, setEntered] = useState(false);
  const [heavy, setHeavy] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [secret, setSecret] = useState(false);
  const [toast, setToast] = useState("");
  const [picker, setPicker] = useState(false);
  const [song, setSong] = useState(site.musicUrl ? "Our song" : "Jingle Bells chime");
  const player = useRef<ReturnType<typeof createPlayer> | null>(null);

  useEffect(() => () => player.current?.pause(), []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const music = async (on: boolean) => {
    player.current ??= createPlayer(site.musicUrl);
    if (!on) { player.current.pause(); setPlaying(false); return; }
    try { await player.current.play(); setPlaying(true); }
    catch { setToast("Music couldn't start on this device."); }
  };

  // Swap the current tune for another and start it. An empty url means the built-in chime.
  const choose = async (url: string, name: string) => {
    player.current?.pause();
    player.current = createPlayer(url);
    setPlaying(false);
    setSong(name);
    setPicker(false);
    await music(true);
  };

  const share = async () => {
    if (!location.protocol.startsWith("http")) { setToast("Put the site online first, then this button shares its link."); return; }
    try {
      if (navigator.share) await navigator.share({ title: "A Christmas surprise for you 🎁", url: location.href });
      else { await navigator.clipboard.writeText(location.href); setToast("Link copied! 🔗"); }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setToast(`Copy this link: ${location.href}`);
    }
  };

  return (
    <>
      <Snow heavy={heavy} />
      <CursorSparkles />
      {!entered && <Entrance onOpen={() => void music(true)} onDone={() => { setEntered(true); scrollTo(0, 0); }} />}
      {entered && (
        <main className="arrive">
          <ScrollSanta />
          <Hero onSecret={() => setSecret(true)} />
          <Letter />
          <Gallery />
          {/* <Gifts /> */}
          <CatchGame />
          {/* <Playroom /> */}
          <ScratchCard />
          <Wishes />
          <Lanterns />
          <Bouquet />
          <Finale />
          <nav className="dock" aria-label="Surprise controls">
            <button onClick={() => void music(!playing)} aria-pressed={playing}>{playing ? "⏸ Pause" : "▶ Music"}</button>
            <button onClick={() => setPicker(true)} aria-haspopup="dialog">🎵 Song</button>
            <button onClick={() => setHeavy(!heavy)} aria-pressed={heavy}>❄️ {heavy ? "Less snow" : "Make It Snow"}</button>
            <button onClick={() => void share()}>🔗 Share</button>
          </nav>
        </main>
      )}
      {picker && (
        <div role="dialog" aria-modal="true" aria-label="Choose your music" className="modal" onClick={(e) => e.target === e.currentTarget && setPicker(false)}>
          <div className="paper pop w-full max-w-sm text-center">
            <h2 className="hand !text-3xl">Choose your music 🎶</h2>
            <p className="mt-1 text-sm">Now selected: <b className="break-all">{song}</b></p>
            <button autoFocus className="btn mt-4 w-full" onClick={() => void choose("", "Jingle Bells chime")}>🔔 Jingle Bells chime</button>
            <label className="btn mt-3 block w-full cursor-pointer">
              📁 Pick my own song
              <input type="file" accept="audio/*" className="sr-only" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void choose(URL.createObjectURL(file), file.name);
              }} />
            </label>
            <p className="mt-3 text-sm">A song picked here plays on this device only, until the page is closed.</p>
            <button className="mt-3 cursor-pointer underline" onClick={() => setPicker(false)}>Close</button>
          </div>
        </div>
      )}
      {secret && (
        <div role="dialog" aria-modal="true" className="modal" onClick={() => setSecret(false)}>
          <div className="paper pop max-w-md text-center">
            <p className="hand text-2xl">{site.secret}</p>
            <button autoFocus className="btn mt-5">Keep it safe 🤫</button>
          </div>
        </div>
      )}
      {toast && <p role="status" className="toast">{toast}</p>}
    </>
  );
}
