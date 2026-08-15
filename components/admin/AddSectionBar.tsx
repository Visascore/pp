"use client";

import { useTransition } from "react";
import { addSection } from "@/app/admin/actions";
import type { SectionType } from "@/lib/types";

const OPTIONS: { type: SectionType; label: string }[] = [
  { type: "text", label: "+ Text" },
  { type: "image", label: "+ Image" },
  { type: "gallery", label: "+ Gallery" },
  { type: "quote", label: "+ Quote" },
  { type: "stats", label: "+ Stats" },
];

export default function AddSectionBar({ caseStudyId }: { caseStudyId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-wrap gap-2">
      {OPTIONS.map((opt) => (
        <button
          key={opt.type}
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(() => addSection(caseStudyId, opt.type))
          }
          className="border-2 border-black bg-white px-3 py-1.5 font-pixel text-[10px] shadow-win active:translate-y-[1px] active:shadow-none disabled:opacity-60"
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
