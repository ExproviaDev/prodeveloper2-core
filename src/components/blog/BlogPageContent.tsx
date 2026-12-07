import BlogIndex from "@/components/blog/BlogIndex";
import { normalizeBlogQuery, type BlogSearchParams } from "@/lib/blog";
import { getBlogCategories, getBlogPage } from "@/services/blog";

export default async function BlogPageContent({ searchParams }: { searchParams: BlogSearchParams }) {
  const params = await searchParams;
  const query = normalizeBlogQuery(
    typeof params.search === "string" ? params.search : typeof params.s_query === "string" ? params.s_query : "",
    typeof params.categories === "string" ? params.categories : typeof params.category === "string" ? params.category : "0",
  );
  const [initialData, initialCategories, allPosts] = await Promise.all([
    getBlogPage(1, query.search, query.category),
    getBlogCategories(),
    getBlogPage(),
  ]);
  return <BlogIndex
    initialData={initialData}
    initialCategories={initialCategories}
    recentPosts={allPosts.posts.slice(0, 5)}
    allPostsTotal={allPosts.total}
    initialQuery={query}
    initialError=""
    initialCategoriesError=""
  />;
}
