"use client";

import ServicesSection from "@/components/ServicesSection";
import SelectedWorks from "@/components/home/SelectedWorks";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import serviceData from "@/data/services.json";
import { mockHomePageData } from "@/data/mock-content";

export default function BrowserCachedHomeData({
  showServices = true,
  showProjects = true,
  showFeedback = true,
}: {
  showServices?: boolean;
  showProjects?: boolean;
  showFeedback?: boolean;
} = {}) {
  return (
    <>
      {showServices && (
        <ServicesSection
          initialServices={mockHomePageData.services}
          source="featured"
          useCachedData={false}
          viewAll={serviceData.home.viewAll}
        />
      )}
      {showProjects && <SelectedWorks projects={mockHomePageData.projects} />}
      {showFeedback && <TestimonialsSection initialData={mockHomePageData.feedback} />}
    </>
  );
}
