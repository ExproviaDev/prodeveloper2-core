"use server";

import { mockFeedback } from "@/data/mock-content";
import { feedbackPageSize } from "@/lib/feedback";

export type FeedbackResponse = {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  rating?: string | number | null;
  _embedded?: { "wp:featuredmedia"?: { source_url?: string }[] };
};

export type FeedbackPageResult = {
  items: FeedbackResponse[];
  page: number;
  total: number;
  totalPages: number;
};

export async function getLatestFeedback(): Promise<{ items: FeedbackResponse[]; total: number }> {
  return { items: mockFeedback.slice(0, 6), total: mockFeedback.length };
}

export async function getFeedbackPage(page = 1): Promise<FeedbackPageResult> {
  const normalizedPage = Math.max(1, Math.floor(page));
  const start = (normalizedPage - 1) * feedbackPageSize;
  return {
    items: mockFeedback.slice(start, start + feedbackPageSize),
    page: normalizedPage,
    total: mockFeedback.length,
    totalPages: Math.ceil(mockFeedback.length / feedbackPageSize),
  };
}
