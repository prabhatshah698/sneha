"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

const calm = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One canvas for all snow. Flakes drift away from the pointer or finger. */
export function Snow({ heavy }: { heavy: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, frame = 0;
    const pointer = { x: -999, y: -999 };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const base = w < 640 ? 70 : 150;
    const count = calm() ? 30 : heavy ? base * 3 : base;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.6 + 0.8, p: Math.random() * 6.28,
    }));
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.85)";
      for (const f of flakes) {
        f.y += f.r * (heavy ? 0.7 : 0.38);
        f.x += Math.sin(t / 1400 + f.p) * 0.35;
        const dx = f.x - pointer.x, dy = f.y - pointer.y, d = Math.hypot(dx, dy);
        if (d < 80 && d > 0) { f.x += (dx / d) * 3; f.y += (dy / d) * 3; }
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.29); ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    const move = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; };
    addEventListener("resize", size);
    addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, [heavy]);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
}

/** Sparkle trail that follows a mouse (desktop only). */
export function CursorSparkles() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || calm()) return;
    let last = 0;
    const move = (e: PointerEvent) => {
      if (e.timeStamp - last < 60) return;
      last = e.timeStamp;
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = Math.random() > 0.5 ? "✦" : "❄";
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 800);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);
  return null;
}

/** A burst of confetti or emoji. Change `shot` to fire again. */
export function Burst({ shot, symbols, full = false }: { shot: number; symbols?: string[]; full?: boolean }) {
  const [bits, setBits] = useState<number[]>([]);
  useEffect(() => {
    if (!shot) return;
    setBits(Array.from({ length: full ? 110 : 45 }, (_, i) => i));
    const t = setTimeout(() => setBits([]), 3800);
    return () => clearTimeout(t);
  }, [shot, full]);
  const colors = ["#ffd166", "#c1121f", "#2a9d5c", "#fff8e7", "#ff7b9c"];
  return (
    <div aria-hidden="true" className={`pointer-events-none inset-0 z-50 overflow-hidden ${full ? "fixed" : "absolute"}`}>
      {bits.map((i) => {
        const spread = (((i * 47) % 100) - 50) / 50;
        return (
          <span
            key={`${shot}-${i}`}
            className="burst"
            style={{
              ["--x" as string]: `${spread * (full ? 55 : 22)}vmax`,
              ["--y" as string]: `${-((i * 31) % (full ? 45 : 22)) - 6}vmax`,
              animationDelay: `${(i % 10) * 0.04}s`,
              color: colors[i % 5],
              background: symbols ? "transparent" : colors[i % 5],
              width: symbols ? "auto" : 8,
              height: symbols ? "auto" : 13,
              fontSize: 16 + (i % 4) * 6,
            }}
          >
            {symbols?.[i % symbols.length]}
          </span>
        );
      })}
    </div>
  );
}

/** Fades a section up when it scrolls into view. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`}>{children}</div>;
}

export function useInView(ref: React.RefObject<Element | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

export function Lights() {
  return (
    <div className="lights" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 6) * 0.3}s` }} />)}
    </div>
  );
}
