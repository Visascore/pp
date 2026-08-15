import type { Section } from "@/lib/types";

export default function SectionRenderer({ section }: { section: Section }) {
  const c = section.content ?? {};

  switch (section.type) {
    case "text":
      return (
        <div className="px-4 py-4">
          {c.heading && (
            <h3 className="mb-2 font-pixel text-xs text-black md:text-sm">
              {c.heading}
            </h3>
          )}
          {c.body && (
            <p className="whitespace-pre-line text-sm leading-relaxed text-ink">
              {c.body}
            </p>
          )}
        </div>
      );

    case "image":
      return (
        <figure className="px-4 py-4">
          {c.url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={c.url}
              alt={c.caption ?? ""}
              className="w-full border-2 border-black object-cover"
            />
          )}
          {c.caption && (
            <figcaption className="mt-2 text-xs text-platinum-dark">
              {c.caption}
            </figcaption>
          )}
        </figure>
      );

    case "gallery":
      return (
        <div className="grid grid-cols-2 gap-3 px-4 py-4">
          {(c.urls ?? []).map((img, i) => (
            <figure key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.caption ?? ""}
                className="aspect-square w-full border-2 border-black object-cover"
              />
              {img.caption && (
                <figcaption className="mt-1 text-[11px] text-platinum-dark">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      );

    case "quote":
      return (
        <blockquote className="mx-4 my-4 border-l-4 border-black bg-white p-4">
          <p className="text-sm italic leading-relaxed text-ink">
            &ldquo;{c.quote}&rdquo;
          </p>
          {c.attribution && (
            <footer className="mt-2 text-xs text-platinum-dark">
              — {c.attribution}
            </footer>
          )}
        </blockquote>
      );

    case "stats":
      return (
        <div className="grid grid-cols-2 gap-3 px-4 py-4">
          {(c.stats ?? []).map((s, i) => (
            <div
              key={i}
              className="border-2 border-black bg-white p-3 text-center shadow-win"
            >
              <div className="font-pixel text-base text-highlight md:text-lg">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-wide text-platinum-dark">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
}
