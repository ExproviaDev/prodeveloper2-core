import { getLatestFeedback } from "@/services/feedback";
import { featuredProjects } from "@/services/projects";
import { getFeaturedServiceCards } from "@/services/services";

const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function GET() {
  const [services, projects, feedback] = await Promise.all([
    getFeaturedServiceCards(),
    featuredProjects(),
    getLatestFeedback(),
  ]);
  return Response.json({ services, projects, feedback }, { headers });
}
