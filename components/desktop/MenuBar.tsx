"use client";

import { useEffect, useState } from "react";

export default function MenuBar({ ownerName }: { ownerName: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-8 items-center justify-between border-b-2 border-black bg-white px-3 font-pixel text-[10px] text-black shadow-win md:text-xs">
      <div className="flex items-center gap-5">
        <span className="text-sm md:text-base">◆</span>
        <span className="hidden sm:inline">File</span>
        <span className="hidden sm:inline">Edit</span>
        <span className="hidden sm:inline">View</span>
        <a
          href="/admin"
          className="hidden underline decoration-dotted underline-offset-2 hover:text-highlight sm:inline"
        >
          Admin
        </a>
      </div>
      <div className="truncate px-2">{ownerName}</div>
      <div>{time}</div>
    </div>
  );
}
