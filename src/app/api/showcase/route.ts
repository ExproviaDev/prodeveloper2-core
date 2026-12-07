import { getShowcaseFilters, getShowcaseResults } from "@/services/projects";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const kind = params.get("kind");
  const page = params.get("page") ?? "1";
  const search = params.get("search") ?? "";
  const filters = params.get("filters") ?? "";
  const resource = params.get("resource") ?? "pages";
  const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  if ((kind !== "projects" && kind !== "demos") ||
    !/^[1-9]\d{0,3}$/.test(page) || search.length > 200 || filters.length > 1200 ||
    !["pages", "filters"].includes(resource)) {
    return Response.json({ error: "Invalid showcase query" }, { status: 400, headers });
  }
  const data = resource === "filters"
    ? await getShowcaseFilters(kind)
    : await getShowcaseResults(kind, Number(page), search, filters);
  return Response.json(data, { headers });
}
