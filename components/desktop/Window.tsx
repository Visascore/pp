"use client";

import { useRef, useState } from "react";

export default function Window({
  title,
  x,
  y,
  z,
  width = 480,
  onClose,
  onFocus,
  onMove,
  children,
}: {
  title: string;
  x: number;
  y: number;
  z: number;
  width?: number;
  onClose: () => void;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}) {
  const dragRef = useRef<{ dx: number; dy: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    onFocus();
    dragRef.current = { dx: e.clientX - x, dy: e.clientY - y };
    setDragging(true);
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const nx = e.clientX - dragRef.current.dx;
    const ny = Math.max(32, e.clientY - dragRef.current.dy);
    onMove(nx, ny);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
    setDragging(false);
  };

  return (
    <div
      className="absolute flex max-h-[80vh] flex-col border-2 border-black bg-white shadow-win-lg"
      style={{
        left: x,
        top: y,
        width: `min(${width}px, 92vw)`,
        zIndex: z,
      }}
      onMouseDown={onFocus}
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`flex h-7 flex-none items-center justify-between border-b-2 border-black px-1 ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, #000 0px, #000 1px, #fff 1px, #fff 3px)",
        }}
      >
        <button
          aria-label="Close window"
          onClick={onClose}
          onPointerDown={(e) => e.stopPropagation()}
          className="ml-1 h-3.5 w-3.5 flex-none border-2 border-black bg-white shadow-inset hover:bg-platinum"
        />
        <span className="mx-2 flex-1 truncate bg-white px-2 text-center font-pixel text-[10px] text-black md:text-xs">
          {title}
        </span>
        <span className="mr-1 h-3.5 w-3.5 flex-none border-2 border-black bg-white shadow-inset" />
      </div>
      <div className="retro-scroll min-h-0 flex-1 overflow-y-auto bg-paper">
        {children}
      </div>
    </div>
  );
}
