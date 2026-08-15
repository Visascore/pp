import type { CaseStudy } from "@/lib/types";
import SectionRenderer from "./SectionRenderer";

export default function CaseStudyContent({ cs }: { cs: CaseStudy }) {
  return (
    <div>
      <div className="border-b-2 border-black bg-white px-4 py-4">
        <h2 className="font-pixel text-sm text-black md:text-base">
          {cs.title}
        </h2>
        {cs.subtitle && (
          <p className="mt-1 text-sm text-platinum-dark">{cs.subtitle}</p>
        )}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] uppercase tracking-wide text-platinum-dark">
          {cs.role && <span>Role: {cs.role}</span>}
          {cs.year && <span>Year: {cs.year}</span>}
        </div>
        {cs.tags && cs.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {cs.tags.map((t) => (
              <span
                key={t}
                className="border border-black bg-paper px-1.5 py-0.5 text-[10px]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {cs.cover_image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cs.cover_image}
          alt={cs.title}
          className="w-full border-b-2 border-black object-cover"
        />
      )}

      {(cs.sections ?? []).map((s) => (
        <SectionRenderer key={s.id} section={s} />
      ))}

      <div className="border-t-2 border-black px-4 py-3">
        <a
          href={`/work/${cs.slug}`}
          className="text-xs underline decoration-dotted underline-offset-2 hover:text-highlight"
        >
          Open shareable version →
        </a>
      </div>
    </div>
  );
}
