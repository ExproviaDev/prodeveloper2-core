import "server-only";

import { mockBlogArticles, mockBlogCategories, mockBlogPosts } from "@/data/mock-content";
import { blogPageSize, normalizeBlogQuery, type BlogArticle, type BlogCategory, type BlogPage, type BlogPost } from "@/lib/blog";

export async function getBlogPage(page = 1, search = "", category: number | string = 0): Promise<BlogPage> {
  const query = normalizeBlogQuery(search, category);
  const matching = mockBlogPosts.filter((post) => {
    const matchesSearch = !query.search || `${post.title} ${post.excerpt} ${post.categoryNames.join(" ")}`.toLowerCase().includes(query.search.toLowerCase());
    const matchesCategory = !query.category || post.categoryIds.includes(query.category);
    return matchesSearch && matchesCategory;
  });
  const normalizedPage = Math.max(1, Math.floor(page));
  const totalPages = Math.ceil(matching.length / blogPageSize);
  const start = (normalizedPage - 1) * blogPageSize;
  return {
    posts: matching.slice(start, start + blogPageSize),
    total: matching.length,
    totalPages,
    refreshedAt: Date.now(),
  };
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  return mockBlogCategories;
}

export async function getBlogArticle(slug: string): Promise<BlogArticle | null> {
  if (!slug || slug.length > 200 || /[/?#]/.test(slug)) return null;
  return mockBlogArticles.find((article) => article.slug === slug) ?? null;
}

export async function getBlogNeighbor(
  id: number,
  _date: string,
  direction: "previous" | "next",
): Promise<BlogPost | null> {
  const index = mockBlogPosts.findIndex((post) => post.id === id);
  if (index < 0) return null;
  const neighborIndex = direction === "previous" ? index + 1 : index - 1;
  return mockBlogPosts[neighborIndex] ?? null;
}
