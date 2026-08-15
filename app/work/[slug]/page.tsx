import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import SectionRenderer from "@/components/desktop/SectionRenderer";
import type { CaseStudy } from "@/lib/types";

export const revalidate = 0;

async function getCaseStudy(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("case_studies")
    .select("*, sections(*)")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!data) return null;
  const cs = data as CaseStudy;
  cs.sections = (cs.sections ?? []).sort(
    (a, b) => a.order_index - b.order_index
  );
  return cs;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = await getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Portfolio OS`,
    description: cs.subtitle ?? undefined,
    openGraph: {
      title: cs.title,
      description: cs.subtitle ?? undefined,
      images: cs.cover_image ? [cs.cover_image] : undefined,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = await getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <div className="min-h-screen bg-[#0B3B8C] px-4 py-10 md:py-16">
      <div className="mx-auto max-w-2xl border-2 border-black bg-white shadow-win-lg">
        <div
          className="flex h-7 items-center justify-between border-b-2 border-black px-2"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, #000 0px, #000 1px, #fff 1px, #fff 3px)",
          }}
        >
          <a
            href="/"
            className="bg-white px-2 font-pixel text-[10px] text-black"
          >
            ← desktop
          </a>
          <span className="bg-white px-2 font-pixel text-[10px] text-black">
            {cs.slug}
          </span>
        </div>

        <div className="bg-paper">
          <div className="border-b-2 border-black bg-white px-6 py-6">
            <h1 className="font-pixel text-lg text-black md:text-xl">
              {cs.title}
            </h1>
            {cs.subtitle && (
              <p className="mt-2 text-base text-platinum-dark">
                {cs.subtitle}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs uppercase tracking-wide text-platinum-dark">
              {cs.role && <span>Role: {cs.role}</span>}
              {cs.year && <span>Year: {cs.year}</span>}
            </div>
            {cs.tags && cs.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cs.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-black bg-paper px-2 py-0.5 text-[11px]"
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
        </div>
      </div>
    </div>
  );
}
