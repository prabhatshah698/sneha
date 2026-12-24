"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "../config/site";
import { Burst, Reveal } from "./Effects";

const GOAL = 10;

export function CatchGame() {
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [items, setItems] = useState<{ id: number; x: number; icon: string }[]>([]);
  const [played, setPlayed] = useState(false);
  const id = useRef(0);
  const running = time > 0;
  const won = score >= GOAL;

  useEffect(() => {
    if (!running) return;
    const clock = setInterval(() => setTime((t) => t - 1), 1000);
    const spawn = setInterval(() => {
      const k = ++id.current;
      setItems((list) => [...list, { id: k, x: 4 + Math.random() * 80, icon: ["🎁", "🍬", "⭐", "🍪"][k % 4] }]);
    }, 550);
    return () => { clearInterval(clock); clearInterval(spawn); setItems([]); };
  }, [running]);

  const start = () => { setScore(0); setPlayed(true); setTime(20); };
  const drop = (k: number) => setItems((list) => list.filter((i) => i.id !== k));

  return (
    <section id="game" className="bg-night px-5 py-24 text-center text-cream">
      <Reveal><h2 className="title">Catch Santa&apos;s Goodies 🍪</h2></Reveal>
      <p>Tap {GOAL} treats in 20 seconds to win a prize.</p>
      <p className="my-3 text-xl font-bold text-gold">⏱ {time}s · 🎯 {score}/{GOAL}</p>
      <div className="arena">
        {items.map((i) => (
          <button key={i.id} aria-label="Catch treat" className="treat" style={{ left: `${i.x}%` }}
            onPointerDown={() => { setScore((s) => s + 1); drop(i.id); }}
            onClick={(e) => { if (e.detail === 0) { setScore((s) => s + 1); drop(i.id); } }}
            onAnimationEnd={() => drop(i.id)}>{i.icon}</button>
        ))}
        {!running && (
          <div className="pop absolute inset-0 grid place-content-center gap-4 p-5">
            {played && <p role="status" className="hand text-3xl">{won ? site.gameReward : `You caught ${score}. So close, try again!`}</p>}
            <button className="btn mx-auto" onClick={start}>{played ? "Play again 🔁" : "Start the game ▶"}</button>
          </div>
        )}
      </div>
      <Burst shot={!running && won ? id.current : 0} symbols={["🏆", "🎉", "✨"]} full />
    </section>
  );
}

export function ScratchCard() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const fill = ctx.createLinearGradient(0, 0, c.width, c.height);
    fill.addColorStop(0, "#c9d6ea"); fill.addColorStop(0.5, "#ffffff"); fill.addColorStop(1, "#aebfd9");
    ctx.fillStyle = fill; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#23457a"; ctx.font = "bold 34px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("❄️ Scratch the snow ❄️", c.width / 2, c.height / 2);
  }, []);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && !e.buttons) return;
    const c = e.currentTarget, box = c.getBoundingClientRect(), ctx = c.getContext("2d")!;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc((e.clientX - box.left) * (c.width / box.width), (e.clientY - box.top) * (c.height / box.height), 38, 0, 6.29);
    ctx.fill();
  };
  const check = () => {
    const c = ref.current!;
    const data = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 64) if (data[i] === 0) clear++;
    if (clear / (data.length / 64) > 0.45) setDone(true);
  };


  return (
    <section id="scratch" className="bg-berry px-5 py-24 text-center text-cream">
      <Reveal><h2 className="title">Hidden Under The Snow ❄️</h2></Reveal>
      <div className="paper relative mx-auto grid min-h-[260px] w-full max-w-lg place-items-center overflow-hidden rounded-2xl px-6 py-8 sm:min-h-[300px]">

  <p className="hand w-full whitespace-pre-line break-words text-center leading-relaxed">
    {site.scratchMessage}
  </p>

  {!done && (
    <canvas
      ref={ref}
      width={600}
      height={300}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full cursor-grab touch-none rounded-2xl"
      onPointerDown={scratch}
      onPointerMove={scratch}
      onPointerUp={check}
      onPointerLeave={check}
    />
  )}

</div>
      {!done && <button className="mt-4 cursor-pointer underline" onClick={() => setDone(true)}>Reveal it for me</button>}
      <Burst shot={done ? 1 : 0} symbols={["💛", "❄️", "✨"]} />
    </section>
  );
}

export function Lanterns() {
  const [text, setText] = useState("");
  const [list, setList] = useState<{ id: number; text: string; x: number }[]>([]);
  const [count, setCount] = useState(0);
  const release = (e: FormEvent) => {
    e.preventDefault();
    const id = count + 1;
    setCount(id);
    setList((l) => [...l, { id, text: text.trim() || "Joy ✨", x: 8 + ((id * 29) % 68) }]);
    setText("");
  };
  return (
    <section id="lanterns" className="hero relative overflow-hidden px-5 py-24 text-center text-cream">
      <Reveal><h2 className="title">Send A Wish To The Sky 🏮</h2></Reveal>
      <div className="sky">
        <i className="shooting" /><i className="shooting" />
        {list.map((l) => (
          <span key={l.id} className="lantern" style={{ left: `${l.x}%` }} onAnimationEnd={(e) => e.animationName === "rise-sky" && setList((all) => all.filter((a) => a.id !== l.id))}>{l.text}</span>
        ))}
      </div>
      <form onSubmit={release} className="relative mx-auto flex max-w-md flex-col gap-3">
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={40} aria-label="Your wish" placeholder="Type your wish…" className="rounded-full bg-cream px-5 py-3 text-center text-night" />
        <button className="btn">Release the lantern 🏮</button>
      </form>
      <p role="status" className="mt-3">{count > 0 && `${count} wish${count > 1 ? "es" : ""} on the way ✨`}</p>
    </section>
  );
}

/** A little sleigh that rides across the top as you scroll. */
export function ScrollSanta() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      ref.current?.style.setProperty("--p", String(max > 0 ? scrollY / max : 0));
    };
    move();
    addEventListener("scroll", move, { passive: true });
    return () => removeEventListener("scroll", move);
  }, []);
  return <div ref={ref} className="progress" aria-hidden="true"><i /><span>🎅</span></div>;
}
