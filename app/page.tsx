import { createClient } from "@/lib/supabase/server";
import Desktop from "@/components/desktop/Desktop";
import type { CaseStudy } from "@/lib/types";

export const revalidate = 0;

export default async function HomePage() {
  const supabase = await createClient();

  const { data: caseStudies } = await supabase
    .from("case_studies")
    .select("*, sections(*)")
    .eq("published", true)
    .order("order_index", { ascending: true });

  const items = ((caseStudies ?? []) as CaseStudy[]).map((cs) => ({
    ...cs,
    sections: (cs.sections ?? []).sort(
      (a, b) => a.order_index - b.order_index
    ),
  }));

  return <Desktop caseStudies={items} />;
}
