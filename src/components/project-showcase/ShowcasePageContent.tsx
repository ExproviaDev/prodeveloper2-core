import ShowcaseGallery from "@/components/project-showcase/ShowcaseGallery";
import { getShowcaseFilters, getShowcaseResults, type ShowcaseKind } from "@/services/projects";
import { parseShowcaseFilters, serializeShowcaseFilterIds } from "@/lib/project-showcase";

export type ShowcaseSearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ShowcasePageContent({
  kind,
  searchParams,
}: {
  kind: ShowcaseKind;
  searchParams: ShowcaseSearchParams;
}) {
  const params = await searchParams;
  const search = typeof params.search === "string" ? params.search.slice(0, 200) : "";
  const filterQuery = typeof params.filters === "string" ? params.filters.slice(0, 1200) : "";
  const filterData = await getShowcaseFilters(kind);
  const initialSelected = parseShowcaseFilters(filterQuery, filterData.groups);
  const filters = serializeShowcaseFilterIds(initialSelected);
  const initialData = await getShowcaseResults(kind, 1, search, filters);
  return (
    <ShowcaseGallery
      kind={kind}
      groups={filterData.groups}
      demoTagNames={filterData.demoTagNames}
      initialFiltersComplete
      initialSearch={search}
      initialSelected={initialSelected}
      initialProjects={initialData.projects}
      initialTotal={initialData.total}
      initialTotalPages={initialData.totalPages}
      initialRefreshedAt={initialData.refreshedAt}
    />
  );
}
