"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { SectionType } from "@/lib/types";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function createCaseStudy(formData: FormData) {
  const supabase = await createClient();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;

  const { data, error } = await supabase
    .from("case_studies")
    .insert({
      title,
      slug: slugify(title) || `case-study-${Date.now()}`,
      published: false,
      order_index: Date.now(),
    })
    .select("id")
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Could not create case study");
  }

  revalidatePath("/admin");
  redirect(`/admin/case-studies/${data.id}`);
}

export async function updateCaseStudy(id: string, formData: FormData) {
  const supabase = await createClient();

  const tagsRaw = String(formData.get("tags") ?? "");
  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const payload = {
    title: String(formData.get("title") ?? ""),
    slug: slugify(String(formData.get("slug") ?? "")),
    subtitle: String(formData.get("subtitle") ?? "") || null,
    role: String(formData.get("role") ?? "") || null,
    year: String(formData.get("year") ?? "") || null,
    icon: String(formData.get("icon") ?? "folder"),
    cover_image: String(formData.get("cover_image") ?? "") || null,
    tags: tags.length ? tags : null,
    published: formData.get("published") === "on",
  };

  const { error } = await supabase
    .from("case_studies")
    .update(payload)
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  revalidatePath(`/admin/case-studies/${id}`);
  revalidatePath("/");
  revalidatePath(`/work/${payload.slug}`);
}

export async function deleteCaseStudy(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("case_studies").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin");
}

export async function addSection(caseStudyId: string, type: SectionType) {
  const supabase = await createClient();

  const { count } = await supabase
    .from("sections")
    .select("id", { count: "exact", head: true })
    .eq("case_study_id", caseStudyId);

  const defaultContent =
    type === "stats"
      ? { stats: [{ label: "Label", value: "Value" }] }
      : type === "gallery"
      ? { urls: [] }
      : {};

  const { error } = await supabase.from("sections").insert({
    case_study_id: caseStudyId,
    type,
    content: defaultContent,
    order_index: count ?? 0,
  });

  if (error) throw new Error(error.message);
  revalidatePath(`/admin/case-studies/${caseStudyId}`);
  revalidatePath("/");
}

export async function updateSection(
  id: string,
  caseStudyId: string,
  content: Record<string, unknown>
) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("sections")
    .update({ content })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/case-studies/${caseStudyId}`);
  revalidatePath("/");
}

export async function deleteSection(id: string, caseStudyId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("sections").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/case-studies/${caseStudyId}`);
  revalidatePath("/");
}

export async function moveSection(
  id: string,
  caseStudyId: string,
  direction: "up" | "down"
) {
  const supabase = await createClient();
  const { data: sections } = await supabase
    .from("sections")
    .select("id, order_index")
    .eq("case_study_id", caseStudyId)
    .order("order_index", { ascending: true });

  if (!sections) return;
  const idx = sections.findIndex((s) => s.id === id);
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (idx === -1 || swapIdx < 0 || swapIdx >= sections.length) return;

  const a = sections[idx];
  const b = sections[swapIdx];

  await supabase
    .from("sections")
    .update({ order_index: b.order_index })
    .eq("id", a.id);
  await supabase
    .from("sections")
    .update({ order_index: a.order_index })
    .eq("id", b.id);

  revalidatePath(`/admin/case-studies/${caseStudyId}`);
  revalidatePath("/");
}
