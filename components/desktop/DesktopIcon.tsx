"use client";

import { useRef } from "react";

const GLYPHS: Record<string, string> = {
  folder: "🗀",
  info: "ⓘ",
  mail: "✉",
  star: "★",
  disk: "💾",
  doc: "📄",
};

export default function DesktopIcon({
  label,
  icon,
  onOpen,
}: {
  label: string;
  icon?: string | null;
  onOpen: () => void;
}) {
  const lastTap = useRef(0);

  const handleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 350) {
      onOpen();
    }
    lastTap.current = now;
  };

  return (
    <button
      onDoubleClick={onOpen}
      onClick={handleTap}
      className="group flex w-20 flex-col items-center gap-1 rounded-sm p-2 text-center outline-none focus-visible:ring-2 focus-visible:ring-phosphor md:w-24"
    >
      <span className="flex h-10 w-10 items-center justify-center border-2 border-black bg-white text-xl shadow-win group-active:translate-y-[1px] md:h-12 md:w-12 md:text-2xl">
        {GLYPHS[icon ?? "folder"] ?? GLYPHS.folder}
      </span>
      <span className="font-pixel text-[9px] leading-tight text-white text-shadow-win md:text-[10px]">
        {label}
      </span>
    </button>
  );
}
