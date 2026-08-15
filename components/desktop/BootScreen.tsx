"use client";

import { useEffect, useState } from "react";

const LINES = [
  "PORTFOLIO OS v2.6",
  "COPYRIGHT (C) 1991-2026",
  "",
  "RAM CHECK.......... 640K OK",
  "LOADING TYPEFACES.. OK",
  "MOUNTING WORK/....... OK",
  "STARTING FINDER....",
];

export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (visibleLines < LINES.length) {
      const t = setTimeout(() => setVisibleLines((v) => v + 1), 160);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setDone(true), 500);
      return () => clearTimeout(t);
    }
  }, [visibleLines]);

  useEffect(() => {
    if (done) {
      const t = setTimeout(onDone, 350);
      return () => clearTimeout(t);
    }
  }, [done, onDone]);

  return (
    <div
      className={`fixed inset-0 z-[999] flex items-center justify-center bg-black transition-opacity duration-300 ${
        done ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-xl px-8 font-mono text-sm text-phosphor md:text-base">
        {LINES.slice(0, visibleLines).map((line, i) => (
          <div key={i} className="leading-relaxed">
            {line || "\u00A0"}
          </div>
        ))}
        {visibleLines >= LINES.length && (
          <span className="inline-block h-4 w-2.5 animate-blink bg-phosphor align-middle" />
        )}
      </div>
    </div>
  );
}
