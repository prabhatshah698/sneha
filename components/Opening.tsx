"use client";
import { useState } from "react";
import { GiftBox, Tree } from "./Art";
import { Burst, Lights } from "./Effects";
import { Mascot } from "./Mascot";

export function Entrance({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const click = () => {
    setOpen(true);
    onOpen();
    setTimeout(onDone, 2000);
  };
  return (
    <div className={`entrance fixed inset-0 z-30 flex flex-col items-center justify-center overflow-hidden px-6 text-center ${open ? "leaving" : ""}`}>
      <Lights />
      <div className="moon" aria-hidden="true" />
      <Tree className="absolute bottom-6 -left-8 w-32 opacity-90 sm:left-[8%] sm:w-52" />
      <div className="hill" aria-hidden="true" />
      <h1 className="script glow relative text-6xl text-cream sm:text-8xl">Hii Sneha ! 🎄</h1>
      <p className="relative mt-3 max-w-sm text-lg text-cream">I have prepared a little Christmas wishes for you...</p>
      <div className="relative flex items-end justify-center">
        <Mascot className="w-44 sm:w-60" />
        <GiftBox open={open} className={`-ml-3 mb-3 w-32 sm:w-48 ${open ? "" : "wiggle"}`} />
      </div>
      <button className="btn relative" onClick={click} disabled={open}>
        {open ? "Unwrapping…" : "Tap to Feel the Christmas Magic 🎁"}
      </button>
      <Burst shot={open ? 1 : 0} full />
    </div>
  );
}
