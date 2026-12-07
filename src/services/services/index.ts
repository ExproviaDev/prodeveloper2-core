"use server";

import { mockServices } from "@/data/mock-content";
import { toServiceCard, type ServiceCardData } from "@/lib/service-card";

export type ServiceProcessStep = {
  title: string;
  text: string;
  image?: string | null;
  image_width?: number;
  image_height?: number;
};

export type ServiceResponse = {
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  service_data?: {
    description?: string | null;
    image?: string | null;
    short_intro?: string | null;
    trust_indicators?: { heading: string; sub_heading: string }[] | null;
    process_steps?: ServiceProcessStep[] | null;
  };
};

export async function featuredServices(): Promise<ServiceResponse[]> {
  return mockServices.slice(0, 6);
}

export async function getAllServices(): Promise<ServiceResponse[]> {
  return mockServices;
}

export async function getServiceDetail(serviceSlug: string): Promise<ServiceResponse | null> {
  return mockServices.find((service) => service.slug === serviceSlug) ?? null;
}

export async function getFeaturedServiceCards(): Promise<ServiceCardData[]> {
  return (await featuredServices()).map(toServiceCard);
}

export async function getAllServiceCards(): Promise<ServiceCardData[]> {
  return mockServices.map(toServiceCard);
}
