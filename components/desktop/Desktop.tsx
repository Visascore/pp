"use client";

import { useEffect, useMemo, useState } from "react";
import BootScreen from "./BootScreen";
import MenuBar from "./MenuBar";
import DesktopIcon from "./DesktopIcon";
import Window from "./Window";
import CaseStudyContent from "./CaseStudyContent";
import type { CaseStudy } from "@/lib/types";

const OWNER_NAME = "Ben's Portfolio";

type StaticWindowId = "about" | "contact";
type WindowId = string | StaticWindowId;

interface OpenWindow {
  id: WindowId;
  x: number;
  y: number;
  z: number;
}

export default function Desktop({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const [booted, setBooted] = useState(false);
  const [skipBoot, setSkipBoot] = useState(false);
  const [windows, setWindows] = useState<OpenWindow[]>([]);
  const [zCounter, setZCounter] = useState(10);

  useEffect(() => {
    if (sessionStorage.getItem("portfolio-os-booted") === "1") {
      setSkipBoot(true);
      setBooted(true);
    }
  }, []);

  const handleBootDone = () => {
    sessionStorage.setItem("portfolio-os-booted", "1");
    setBooted(true);
  };

  const openWindow = (id: WindowId) => {
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      const nextZ = zCounter + 1;
      setZCounter(nextZ);
      if (existing) {
        return prev.map((w) => (w.id === id ? { ...w, z: nextZ } : w));
      }
      const offset = prev.length * 24;
      return [
        ...prev,
        {
          id,
          x: 60 + offset + Math.random() * 20,
          y: 70 + offset,
          z: nextZ,
        },
      ];
    });
  };

  const closeWindow = (id: WindowId) =>
    setWindows((prev) => prev.filter((w) => w.id !== id));

  const focusWindow = (id: WindowId) => openWindow(id);

  const moveWindow = (id: WindowId, x: number, y: number) =>
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );

  const caseStudyMap = useMemo(
    () => new Map(caseStudies.map((cs) => [cs.id, cs])),
    [caseStudies]
  );

  return (
    <main className="crt-frame fixed inset-0 overflow-hidden bg-[#0B3B8C] animate-flicker">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
        }}
      />

      {!skipBoot && !booted && <BootScreen onDone={handleBootDone} />}

      {booted && (
        <>
          <MenuBar ownerName={OWNER_NAME} />

          <div className="absolute left-3 top-12 flex flex-col flex-wrap gap-1 md:left-6 md:top-14">
            <DesktopIcon
              label="About Me"
              icon="info"
              onOpen={() => openWindow("about")}
            />
            {caseStudies.map((cs) => (
              <DesktopIcon
                key={cs.id}
                label={cs.title}
                icon={cs.icon}
                onOpen={() => openWindow(cs.id)}
              />
            ))}
            <DesktopIcon
              label="Contact"
              icon="mail"
              onOpen={() => openWindow("contact")}
            />
          </div>

          {windows.map((w) => {
            if (w.id === "about") {
              return (
                <Window
                  key="about"
                  title="About Me.txt"
                  x={w.x}
                  y={w.y}
                  z={w.z}
                  width={420}
                  onClose={() => closeWindow("about")}
                  onFocus={() => focusWindow("about")}
                  onMove={(x, y) => moveWindow("about", x, y)}
                >
                  <div className="px-4 py-4 text-sm leading-relaxed text-ink">
                    <p>
                      Hi, I&apos;m Ben — a product designer who builds the
                      whole thing: research, interface, and the code that
                      ships it.
                    </p>
                    <p className="mt-3">
                      This portfolio is itself a small product: a
                      self-service desktop where every window on screen is
                      editable from{" "}
                      <a href="/admin" className="underline">
                        /admin
                      </a>{" "}
                      without touching code.
                    </p>
                  </div>
                </Window>
              );
            }
            if (w.id === "contact") {
              return (
                <Window
                  key="contact"
                  title="Contact.app"
                  x={w.x}
                  y={w.y}
                  z={w.z}
                  width={360}
                  onClose={() => closeWindow("contact")}
                  onFocus={() => focusWindow("contact")}
                  onMove={(x, y) => moveWindow("contact", x, y)}
                >
                  <div className="px-4 py-4 text-sm leading-relaxed text-ink">
                    <p>Say hello:</p>
                    <p className="mt-2 font-pixel text-xs">
                      hello@blackhabit.co.uk
                    </p>
                  </div>
                </Window>
              );
            }

            const cs = caseStudyMap.get(w.id);
            if (!cs) return null;
            return (
              <Window
                key={cs.id}
                title={cs.title}
                x={w.x}
                y={w.y}
                z={w.z}
                width={520}
                onClose={() => closeWindow(cs.id)}
                onFocus={() => focusWindow(cs.id)}
                onMove={(x, y) => moveWindow(cs.id, x, y)}
              >
                <CaseStudyContent cs={cs} />
              </Window>
            );
          })}

          {caseStudies.length === 0 && (
            <div className="absolute inset-x-0 bottom-6 text-center font-pixel text-[10px] text-white text-shadow-win">
              No case studies published yet — add one at /admin
            </div>
          )}
        </>
      )}
    </main>
  );
}
