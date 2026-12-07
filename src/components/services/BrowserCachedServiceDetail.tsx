"use client";

import PageHero from "@/components/PageHero";
import ServiceProcess from "@/components/services/ServiceProcess";
import { mockServices } from "@/data/mock-content";
import { plainText } from "@/lib/plain-text";

export default function BrowserCachedServiceDetail({ slug }: { slug: string }) {
  const service = mockServices.find((item) => item.slug === slug);
  if (!service) return null;

  return (
    <>
      <PageHero
        variant="service"
        badge="Next-Gen Web Solutions"
        title={plainText(service.title.rendered)}
        description={plainText(service.service_data?.short_intro || service.service_data?.description || service.content.rendered)}
        stats={(service.service_data?.trust_indicators ?? []).map((indicator) => ({
          value: plainText(indicator.heading),
          label: plainText(indicator.sub_heading),
        }))}
      />
      <ServiceProcess steps={service.service_data?.process_steps ?? []} />
    </>
  );
}
