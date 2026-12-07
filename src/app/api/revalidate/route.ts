export async function POST() {
  return Response.json(
    { error: "CMS revalidation is disabled while the site uses local sample data." },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}
