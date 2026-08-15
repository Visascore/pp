"use client";

import { useState, useTransition } from "react";
import ImageUploader from "./ImageUploader";
import {
  updateSection,
  deleteSection,
  moveSection,
} from "@/app/admin/actions";
import type { Section, SectionContent, StatItem } from "@/lib/types";

const TYPE_LABEL: Record<string, string> = {
  text: "Text block",
  image: "Image",
  gallery: "Gallery",
  quote: "Quote",
  stats: "Stats",
};

export default function SectionEditor({ section }: { section: Section }) {
  const [content, setContent] = useState<SectionContent>(section.content ?? {});
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  const save = (next: SectionContent = content) => {
    setContent(next);
    startTransition(async () => {
      await updateSection(section.id, section.case_study_id, next);
      setSaved(true);
      setTimeout(() => setSaved(false), 1200);
    });
  };

  return (
    <div className="border-2 border-black bg-white p-3 shadow-win">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-pixel text-[10px] uppercase text-platinum-dark">
          {TYPE_LABEL[section.type]}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() =>
              startTransition(() =>
                moveSection(section.id, section.case_study_id, "up")
              )
            }
            className="border-2 border-black px-1.5 text-xs shadow-win active:translate-y-[1px] active:shadow-none"
            aria-label="Move up"
          >
            ↑
          </button>
          <button
            type="button"
            onClick={() =>
              startTransition(() =>
                moveSection(section.id, section.case_study_id, "down")
              )
            }
            className="border-2 border-black px-1.5 text-xs shadow-win active:translate-y-[1px] active:shadow-none"
            aria-label="Move down"
          >
            ↓
          </button>
          <button
            type="button"
            onClick={() =>
              startTransition(() =>
                deleteSection(section.id, section.case_study_id)
              )
            }
            className="border-2 border-black px-1.5 text-xs shadow-win active:translate-y-[1px] active:shadow-none"
          >
            Delete
          </button>
        </div>
      </div>

      {section.type === "text" && (
        <div className="space-y-2">
          <input
            className="w-full border-2 border-black px-2 py-1 text-sm shadow-inset outline-none"
            placeholder="Heading (optional)"
            value={content.heading ?? ""}
            onChange={(e) => setContent({ ...content, heading: e.target.value })}
            onBlur={() => save()}
          />
          <textarea
            className="h-28 w-full border-2 border-black px-2 py-1 text-sm shadow-inset outline-none"
            placeholder="Body text"
            value={content.body ?? ""}
            onChange={(e) => setContent({ ...content, body: e.target.value })}
            onBlur={() => save()}
          />
        </div>
      )}

      {section.type === "image" && (
        <div className="space-y-2">
          <ImageUploader
            value={content.url}
            onChange={(url) => save({ ...content, url })}
          />
          <input
            className="w-full border-2 border-black px-2 py-1 text-sm shadow-inset outline-none"
            placeholder="Caption (optional)"
            value={content.caption ?? ""}
            onChange={(e) => setContent({ ...content, caption: e.target.value })}
            onBlur={() => save()}
          />
        </div>
      )}

      {section.type === "gallery" && (
        <GalleryEditor content={content} onSave={save} />
      )}

      {section.type === "quote" && (
        <div className="space-y-2">
          <textarea
            className="h-20 w-full border-2 border-black px-2 py-1 text-sm shadow-inset outline-none"
            placeholder="Quote"
            value={content.quote ?? ""}
            onChange={(e) => setContent({ ...content, quote: e.target.value })}
            onBlur={() => save()}
          />
          <input
            className="w-full border-2 border-black px-2 py-1 text-sm shadow-inset outline-none"
            placeholder="Attribution (optional)"
            value={content.attribution ?? ""}
            onChange={(e) =>
              setContent({ ...content, attribution: e.target.value })
            }
            onBlur={() => save()}
          />
        </div>
      )}

      {section.type === "stats" && (
        <StatsEditor content={content} onSave={save} />
      )}

      <div className="mt-2 h-3 text-[11px] text-green-700">
        {pending ? "Saving…" : saved ? "Saved." : ""}
      </div>
    </div>
  );
}

function GalleryEditor({
  content,
  onSave,
}: {
  content: SectionContent;
  onSave: (c: SectionContent) => void;
}) {
  const items = content.urls ?? [];

  const update = (i: number, patch: Partial<{ url: string; caption?: string }>) => {
    const next = items.map((it, idx) => (idx === i ? { ...it, ...patch } : it));
    onSave({ ...content, urls: next });
  };

  const remove = (i: number) => {
    onSave({ ...content, urls: items.filter((_, idx) => idx !== i) });
  };

  const add = () => {
    onSave({ ...content, urls: [...items, { url: "", caption: "" }] });
  };

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="border border-black/40 p-2">
          <ImageUploader
            value={item.url}
            onChange={(url) => update(i, { url })}
            label={`Image ${i + 1}`}
          />
          <input
            className="mt-2 w-full border-2 border-black px-2 py-1 text-xs shadow-inset outline-none"
            placeholder="Caption (optional)"
            defaultValue={item.caption ?? ""}
            onBlur={(e) => update(i, { caption: e.target.value })}
          />
          <button
            type="button"
            onClick={() => remove(i)}
            className="mt-2 border-2 border-black bg-white px-2 py-0.5 text-[11px] shadow-win active:translate-y-[1px] active:shadow-none"
          >
            Remove image
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="border-2 border-black bg-white px-2 py-1 text-xs shadow-win active:translate-y-[1px] active:shadow-none"
      >
        + Add image to gallery
      </button>
    </div>
  );
}

function StatsEditor({
  content,
  onSave,
}: {
  content: SectionContent;
  onSave: (c: SectionContent) => void;
}) {
  const stats: StatItem[] = content.stats ?? [];

  const update = (i: number, patch: Partial<StatItem>) => {
    const next = stats.map((s, idx) => (idx === i ? { ...s, ...patch } : s));
    onSave({ ...content, stats: next });
  };

  const remove = (i: number) => onSave({ ...content, stats: stats.filter((_, idx) => idx !== i) });
  const add = () => onSave({ ...content, stats: [...stats, { label: "Label", value: "Value" }] });

  return (
    <div className="space-y-2">
      {stats.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            className="w-1/2 border-2 border-black px-2 py-1 text-xs shadow-inset outline-none"
            defaultValue={s.value}
            placeholder="Value e.g. 42%"
            onBlur={(e) => update(i, { value: e.target.value })}
          />
          <input
            className="w-1/2 border-2 border-black px-2 py-1 text-xs shadow-inset outline-none"
            defaultValue={s.label}
            placeholder="Label"
            onBlur={(e) => update(i, { label: e.target.value })}
          />
          <button
            type="button"
            onClick={() => remove(i)}
            className="border-2 border-black bg-white px-2 py-1 text-[11px] shadow-win active:translate-y-[1px] active:shadow-none"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="border-2 border-black bg-white px-2 py-1 text-xs shadow-win active:translate-y-[1px] active:shadow-none"
      >
        + Add stat
      </button>
    </div>
  );
}
