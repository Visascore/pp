import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateCaseStudy } from "../../actions";
import CoverImageField from "@/components/admin/CoverImageField";
import SectionEditor from "@/components/admin/SectionEditor";
import AddSectionBar from "@/components/admin/AddSectionBar";
import type { CaseStudy, Section } from "@/lib/types";

export const revalidate = 0;

const ICONS = ["folder", "info", "mail", "star", "disk", "doc"];

export default async function EditCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("case_studies")
    .select("*, sections(*)")
    .eq("id", id)
    .single();

  if (!data) notFound();

  const cs = data as CaseStudy;
  const sections = ((cs.sections ?? []) as Section[]).sort(
    (a, b) => a.order_index - b.order_index
  );

  const boundUpdate = updateCaseStudy.bind(null, id);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <a
          href="/admin"
          className="text-xs underline decoration-dotted underline-offset-2"
        >
          ← all case studies
        </a>
        {cs.published && (
          <a
            href={`/work/${cs.slug}`}
            target="_blank"
            className="text-xs underline decoration-dotted underline-offset-2"
          >
            View live →
          </a>
        )}
      </div>

      <form
        action={boundUpdate}
        className="space-y-3 border-2 border-black bg-white p-4 shadow-win"
      >
        <h2 className="font-pixel text-xs text-black">Details</h2>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-xs">
            Title
            <input
              name="title"
              defaultValue={cs.title}
              required
              className="mt-1 w-full border-2 border-black px-2 py-1.5 text-sm shadow-inset outline-none"
            />
          </label>
          <label className="block text-xs">
            Slug
            <input
              name="slug"
              defaultValue={cs.slug}
              required
              className="mt-1 w-full border-2 border-black px-2 py-1.5 text-sm shadow-inset outline-none"
            />
          </label>
        </div>

        <label className="block text-xs">
          Subtitle
          <input
            name="subtitle"
            defaultValue={cs.subtitle ?? ""}
            className="mt-1 w-full border-2 border-black px-2 py-1.5 text-sm shadow-inset outline-none"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block text-xs">
            Role
            <input
              name="role"
              defaultValue={cs.role ?? ""}
              placeholder="Product Designer"
              className="mt-1 w-full border-2 border-black px-2 py-1.5 text-sm shadow-inset outline-none"
            />
          </label>
          <label className="block text-xs">
            Year
            <input
              name="year"
              defaultValue={cs.year ?? ""}
              placeholder="2026"
              className="mt-1 w-full border-2 border-black px-2 py-1.5 text-sm shadow-inset outline-none"
            />
          </label>
          <label className="block text-xs">
            Icon
            <select
              name="icon"
              defaultValue={cs.icon ?? "folder"}
              className="mt-1 w-full border-2 border-black bg-white px-2 py-1.5 text-sm shadow-inset outline-none"
            >
              {ICONS.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block text-xs">
          Tags (comma separated)
          <input
            name="tags"
            defaultValue={(cs.tags ?? []).join(", ")}
            placeholder="Fintech, Mobile, 0→1"
            className="mt-1 w-full border-2 border-black px-2 py-1.5 text-sm shadow-inset outline-none"
          />
        </label>

        <CoverImageField initialUrl={cs.cover_image} />

        <label className="flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            name="published"
            defaultChecked={cs.published}
            className="h-4 w-4 border-2 border-black"
          />
          Published (visible on the desktop)
        </label>

        <button className="border-2 border-black bg-white px-4 py-1.5 font-pixel text-[10px] shadow-win active:translate-y-[1px] active:shadow-none">
          Save details
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="font-pixel text-xs text-black">Sections</h2>
        <AddSectionBar caseStudyId={cs.id} />
        <div className="space-y-3">
          {sections.map((s) => (
            <SectionEditor key={s.id} section={s} />
          ))}
          {sections.length === 0 && (
            <p className="text-sm text-platinum-dark">
              No sections yet. Add a text block, image, gallery, quote, or
              stats row above.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
