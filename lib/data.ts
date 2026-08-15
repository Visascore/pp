import type { CaseStudy } from "./types";

/**
 * All portfolio content lives here for now — no database required.
 *
 * To add a case study: copy one of the objects below, give it a unique
 * `slug`, and fill in the fields. `sections` is an ordered array — the
 * order you list them is the order they render in the window.
 *
 * Section types and their shape:
 *   { type: "text",    content: { heading?, body } }
 *   { type: "image",   content: { url, caption? } }
 *   { type: "gallery", content: { urls: [{ url, caption? }] } }
 *   { type: "quote",   content: { quote, attribution? } }
 *   { type: "stats",   content: { stats: [{ label, value }] } }
 *
 * Set `published: false` to keep a case study out of the live site while
 * you're still drafting it.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: "welcome-terminal",
    slug: "welcome-terminal",
    title: "Welcome.app",
    subtitle: "Read me first",
    role: "Product Design",
    year: "2026",
    tags: ["Onboarding"],
    icon: "info",
    cover_image: null,
    published: true,
    order_index: 0,
    created_at: "",
    sections: [
      {
        id: "welcome-1",
        case_study_id: "welcome-terminal",
        type: "text",
        order_index: 0,
        created_at: "",
        content: {
          heading: "This is a case study window",
          body: "Double-click any icon on the desktop to open a case study. Edit lib/data.ts to replace this with your own work, add images, and build out real sections — no database needed.",
        },
      },
    ],
  },
];
