import { createClient } from "@/lib/supabase/server";
import { createCaseStudy, deleteCaseStudy } from "./actions";
import type { CaseStudy } from "@/lib/types";

export const revalidate = 0;

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("case_studies")
    .select("*")
    .order("order_index", { ascending: true });

  const caseStudies = (data ?? []) as CaseStudy[];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-pixel text-sm text-black">Case Studies</h1>
        <p className="mt-2 text-sm text-ink">
          Add new work, edit sections and images, and control what&apos;s
          published to the desktop.
        </p>
      </div>

      <form
        action={createCaseStudy}
        className="flex flex-col gap-2 border-2 border-black bg-white p-4 shadow-win sm:flex-row"
      >
        <input
          type="text"
          name="title"
          required
          placeholder="New case study title…"
          className="flex-1 border-2 border-black px-2 py-1.5 text-sm shadow-inset outline-none"
        />
        <button className="border-2 border-black bg-white px-4 py-1.5 font-pixel text-[10px] shadow-win active:translate-y-[1px] active:shadow-none">
          + Add
        </button>
      </form>

      <div className="border-2 border-black bg-white shadow-win">
        {caseStudies.length === 0 && (
          <p className="p-4 text-sm text-platinum-dark">
            No case studies yet. Add your first one above.
          </p>
        )}
        {caseStudies.map((cs, i) => (
          <div
            key={cs.id}
            className={`flex items-center justify-between gap-3 px-4 py-3 ${
              i !== 0 ? "border-t-2 border-black" : ""
            }`}
          >
            <div className="min-w-0">
              <a
                href={`/admin/case-studies/${cs.id}`}
                className="truncate font-medium underline decoration-dotted underline-offset-2"
              >
                {cs.title}
              </a>
              <div className="mt-0.5 text-xs text-platinum-dark">
                /{cs.slug} ·{" "}
                {cs.published ? (
                  <span className="text-green-700">published</span>
                ) : (
                  <span>draft</span>
                )}
              </div>
            </div>
            <div className="flex flex-none items-center gap-2">
              <a
                href={`/admin/case-studies/${cs.id}`}
                className="border-2 border-black bg-white px-2 py-1 text-xs shadow-win active:translate-y-[1px] active:shadow-none"
              >
                Edit
              </a>
              <form action={deleteCaseStudy.bind(null, cs.id)}>
                <button className="border-2 border-black bg-white px-2 py-1 text-xs shadow-win active:translate-y-[1px] active:shadow-none">
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
