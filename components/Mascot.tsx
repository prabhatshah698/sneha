"use client";
import { useState } from "react";
import { site } from "../config/site";
import { Burst } from "./Effects";

/** The messenger: wears a Santa hat, talks and showers roses when tapped. */
export function Mascot({ className = "", first = 0 }: { className?: string; first?: number }) {
  const [taps, setTaps] = useState(0);
  const line = site.mascotLines[(first + taps) % site.mascotLines.length];
  return (
    <div className={`mascot ${className}`}>
      <p key={taps} aria-live="polite" className="bubble pop hand">{line}</p>
      <button onClick={() => setTaps(taps + 1)} aria-label="Tap the little messenger" className="mascot-body">
        <span key={taps} className={taps ? "hop" : "block"}>
          <img src={site.mascot} alt="Cartoon boy holding a bouquet of pink roses" className="block w-full" />
          <svg viewBox="0 0 120 90" className="hat" aria-hidden="true">
            <path d="M14 70C22 26 62 2 96 22Q112 34 108 58L90 40L98 70Z" fill="#d62828" />
            <rect x="6" y="64" width="100" height="20" rx="10" fill="#fff" stroke="#e3e8f2" />
            <circle cx="107" cy="60" r="12" fill="#fff" stroke="#e3e8f2" />
          </svg>
        </span>
      </button>
      <Burst shot={taps} symbols={["🌹", "🌸", "💗", "✨"]} />
    </div>
  );
}
