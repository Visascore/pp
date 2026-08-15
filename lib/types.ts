export type SectionType = "text" | "image" | "gallery" | "quote" | "stats";

export interface StatItem {
  label: string;
  value: string;
}

export interface SectionContent {
  [key: string]: unknown;
  // text
  heading?: string;
  body?: string;
  // image
  url?: string;
  caption?: string;
  // gallery
  urls?: { url: string; caption?: string }[];
  // quote
  quote?: string;
  attribution?: string;
  // stats
  stats?: StatItem[];
}

export interface Section {
  id: string;
  case_study_id: string;
  type: SectionType;
  content: SectionContent;
  order_index: number;
  created_at: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  role: string | null;
  year: string | null;
  tags: string[] | null;
  icon: string | null;
  cover_image: string | null;
  published: boolean;
  order_index: number;
  created_at: string;
  sections?: Section[];
}
