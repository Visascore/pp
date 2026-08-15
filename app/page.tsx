import Desktop from "@/components/desktop/Desktop";
import { caseStudies } from "@/lib/data";

export default function HomePage() {
  const items = caseStudies
    .filter((cs) => cs.published)
    .sort((a, b) => a.order_index - b.order_index)
    .map((cs) => ({
      ...cs,
      sections: [...(cs.sections ?? [])].sort(
        (a, b) => a.order_index - b.order_index
      ),
    }));

  return <Desktop caseStudies={items} />;
}
