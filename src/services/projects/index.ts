import "server-only";

import { getMockProjects, getMockShowcaseFilters } from "@/data/mock-content";
import { normalizeShowcaseQuery, showcasePageSize } from "@/lib/showcase-query";

export type ShowcaseKind = "projects" | "demos";

type ProjectTerm = { id: number; name: string; slug: string; taxonomy: string };
type ProjectMedia = { source_url?: string; media_details?: { width: number; height: number } };

export type ProjectResponse = {
  id: number;
  slug?: string;
  date?: string;
  title: { rendered: string };
  link: string;
  "industry-type"?: number[];
  functionality?: number[];
  "demo-tags"?: number[];
  tag_list?: string[];
  acf?: Record<string, unknown>;
  project_data?: { website_link?: { url?: string } | string | null; featured_image?: string | null };
  _embedded?: { "wp:featuredmedia"?: ProjectMedia[]; "wp:term"?: ProjectTerm[][] };
};

export type ShowcaseFilterOption = { id: number; label: string; slug: string; count: number | null };
export type ShowcaseFilterGroup = {
  taxonomy: "industry-type" | "functionality";
  name: string;
  options: ShowcaseFilterOption[];
};
export type ShowcaseFilterData = {
  groups: ShowcaseFilterGroup[];
  demoTagNames: Record<number, string>;
  countsAvailable?: boolean;
};
export type ProjectShowcaseResult = {
  projects: ProjectResponse[];
  total: number;
  totalPages: number;
  refreshedAt: number;
};

export async function getShowcaseFilters(kind: ShowcaseKind): Promise<ShowcaseFilterData> {
  return getMockShowcaseFilters(kind);
}

export async function getShowcaseResults(
  kind: ShowcaseKind,
  page = 1,
  search = "",
  filters = "",
): Promise<ProjectShowcaseResult> {
  const query = normalizeShowcaseQuery(search, filters);
  const selected = new Map<string, Set<number>>();
  for (const entry of query.filters.split(";")) {
    const [taxonomy, rawIds = ""] = entry.split(":");
    if (taxonomy !== "industry-type" && taxonomy !== "functionality") continue;
    selected.set(taxonomy, new Set(rawIds.split(",").map(Number).filter(Number.isInteger)));
  }

  const matching = getMockProjects(kind).filter((project) => {
    const searchText = [project.title.rendered, ...(project.tag_list ?? []), ...(project._embedded?.["wp:term"]?.flat().map((term) => term.name) ?? [])].join(" ").toLowerCase();
    if (query.search && !searchText.includes(query.search.toLowerCase())) return false;
    for (const [taxonomy, ids] of selected) {
      const projectIds = taxonomy === "industry-type" ? project["industry-type"] : project.functionality;
      if (!projectIds?.some((id) => ids.has(id))) return false;
    }
    return true;
  });

  const pageSize = showcasePageSize;
  const normalizedPage = Math.max(1, Math.floor(page));
  const totalPages = Math.ceil(matching.length / pageSize);
  const start = (normalizedPage - 1) * pageSize;
  return {
    projects: matching.slice(start, start + pageSize),
    total: matching.length,
    totalPages,
    refreshedAt: Date.now(),
  };
}

export async function getProjectShowcaseResults(page = 1, search = "", filters = "") {
  return getShowcaseResults("projects", page, search, filters);
}

export async function featuredProjects(): Promise<ProjectResponse[]> {
  return getMockProjects("projects").slice(0, 4);
}
