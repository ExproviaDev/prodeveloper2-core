"use client";

import BlogArticleContent from "@/components/blog/BlogArticleContent";
import type { BlogArticle, BlogCategory, BlogPost } from "@/lib/blog";

export default function BrowserCachedBlogArticle({
  post,
  recentPosts,
  categories,
}: {
  post: BlogArticle;
  recentPosts: BlogPost[];
  categories: BlogCategory[];
}) {
  return <BlogArticleContent post={post} recentPosts={recentPosts} categories={categories} />;
}
