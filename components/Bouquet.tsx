"use client";
import { useRef, useState } from "react";
import { site } from "../config/site";
import { Burst, Reveal, useInView } from "./Effects";

export function Bouquet() {
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage);
  const [shot, setShot] = useState(0);
  const { title, button, message, him, her } = site.bouquet;
  return (
    <section id="bouquet" className="bouquet relative overflow-hidden px-4 py-24 text-center">
      <Reveal><h2 className="title text-berry">{title}</h2></Reveal>
      <div ref={stage} className={`stage ${seen ? "in" : ""} ${shot ? "given" : ""}`}>
        <img key={`him-${shot}`} src={him} alt="A man on one knee offering a bouquet of red roses" className="him" />
        <img key={`her-${shot}`} src={her} alt="A delighted woman with her hands on her cheeks" className="her" />
        {shot > 0 && ["❤️", "💖", "❤️", "💕", "❤️"].map((s, i) => (
          <span key={`${shot}-${i}`} aria-hidden="true" className="rise" style={{ left: `${30 + i * 10}%`, animationDelay: `${i * 0.25}s` }}>{s}</span>
        ))}
      </div>
      <p aria-live="polite" className="hand mx-auto mt-6 min-h-16 max-w-md text-2xl text-night">{shot > 0 && <span key={shot} className="pop block">{message}</span>}</p>
      <button className="btn" onClick={() => setShot((s) => s + 1)}>{button}</button>
      <Burst shot={shot} symbols={["🌹", "🌸", "❤️", "✨"]} />
    </section>
  );
}
