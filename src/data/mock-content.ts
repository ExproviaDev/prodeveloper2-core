import type { BlogArticle, BlogCategory, BlogPost } from "@/lib/blog";
import type { ProjectResponse, ShowcaseFilterData, ShowcaseKind } from "@/services/projects";
import type { FeedbackResponse } from "@/services/feedback";
import type { ServiceResponse } from "@/services/services";

const localImages = [
  "/assets/Default-Houzez-scaled-9b8cb4c2.webp",
  "/assets/Demo-1-Houzez-scaled-c25b0425.webp",
  "/assets/Home-Newspaper-Medicine-Pro-Demo-04-22-2025_09_02_PM-scaled-1-087272c5.webp",
  "/assets/Home-Newspaper-School-Pro-Demo-04-22-2025_09_00_PM-scaled-1-db9f5d54.webp",
  "/assets/Home-Newspaper-Gadgets-Pro-Demo-04-22-2025_06_29_PM-scaled-1-f9bde76f.webp",
  "/assets/Demo-4-Houzez-scaled-f4d4eba7.webp",
];

export const mockServices: ServiceResponse[] = [
  {
    slug: "wordpress-website-development",
    title: { rendered: "WordPress Website Development" },
    content: { rendered: "A sample service for fast, responsive WordPress websites tailored to your business." },
    service_data: {
      description: "Build a flexible, fast and easy-to-manage WordPress website for your business.",
      short_intro: "Flexible websites built around your goals.",
      image: localImages[0],
      trust_indicators: ["Responsive Design", "Easy to Manage", "Search Ready", "Secure Setup"].map((heading) => ({ heading, sub_heading: "Sample service feature" })),
      process_steps: [
        { title: "Plan", text: "Define the goals, pages and features for your sample project." },
        { title: "Design", text: "Create a clear layout that works well on desktop and mobile." },
        { title: "Build", text: "Put the pages and requested features together." },
        { title: "Launch", text: "Review the finished demo and prepare it for launch." },
      ],
    },
  },
  {
    slug: "shopify-website-development",
    title: { rendered: "Shopify Website Development" },
    content: { rendered: "A sample service for clean online stores with a smooth shopping experience." },
    service_data: {
      description: "Set up a clear, responsive Shopify store with useful product and checkout flows.",
      short_intro: "A streamlined storefront for your products.",
      image: "/assets/home/shopify-300x300-96eca828.webp",
      trust_indicators: ["Store Setup", "Product Pages", "Mobile Ready", "Checkout Flow"].map((heading) => ({ heading, sub_heading: "Sample service feature" })),
      process_steps: [
        { title: "Plan your store", text: "Organize products and collections for an easy browse." },
        { title: "Shape the storefront", text: "Apply a consistent design across key store pages." },
        { title: "Add sample products", text: "Show how product details and collections can work." },
        { title: "Review the flow", text: "Check the sample cart and checkout experience." },
      ],
    },
  },
  {
    slug: "full-stack-web-application-development-next-js",
    title: { rendered: "Full Stack Web Application Development (Next.js)" },
    content: { rendered: "A sample service for interactive web applications built with modern frontend patterns." },
    service_data: {
      description: "Create a responsive web application with clear navigation and useful interactive features.",
      short_intro: "Modern web apps with useful interactions.",
      image: "/assets/icons8-next-js-96-62dc22dc.webp",
      trust_indicators: ["Responsive UI", "Reusable Components", "Fast Pages", "Accessible Controls"].map((heading) => ({ heading, sub_heading: "Sample service feature" })),
      process_steps: [
        { title: "Outline the app", text: "Map the screens and interactions for a small demo." },
        { title: "Build the interface", text: "Create reusable components and responsive layouts." },
        { title: "Connect interactions", text: "Add sample client-side flows for the main actions." },
        { title: "Polish", text: "Review the app across common screen sizes." },
      ],
    },
  },
  {
    slug: "webflow-website-development",
    title: { rendered: "Webflow Website Development" },
    content: { rendered: "A sample service for visual websites with a tidy content structure." },
    service_data: { description: "A simple Webflow sample with responsive pages and a manageable content structure.", short_intro: "Responsive pages with a clear content system.", image: localImages[0] },
  },
  {
    slug: "wix-website-development",
    title: { rendered: "Wix Website Development" },
    content: { rendered: "A sample service for small business websites and landing pages." },
    service_data: { description: "A sample business website with clear sections, useful calls to action and mobile layouts.", short_intro: "A practical starter site for a small business.", image: localImages[1] },
  },
  {
    slug: "ui-ux-design",
    title: { rendered: "UI/UX Design" },
    content: { rendered: "A sample design service focused on clarity and simple user journeys." },
    service_data: { description: "Improve page structure and interactions with a clear, user-friendly interface.", short_intro: "Clear interfaces and straightforward user journeys.", image: localImages[2] },
  },
];

export const mockFeedback: FeedbackResponse[] = [
  { id: 1, title: { rendered: "Alex Morgan" }, content: { rendered: "The sample project was easy to review and the pages felt clear on mobile." }, rating: 5 },
  { id: 2, title: { rendered: "Samira K." }, content: { rendered: "A clean demo with a straightforward product browsing experience." }, rating: 5 },
  { id: 3, title: { rendered: "Jordan Lee" }, content: { rendered: "The design sample made the next steps easy to understand." }, rating: 5 },
  { id: 4, title: { rendered: "Nadia R." }, content: { rendered: "The sample booking flow is simple and feels natural to use." }, rating: 5 },
  { id: 5, title: { rendered: "Taylor B." }, content: { rendered: "Helpful example of how the information can be organized." }, rating: 5 },
  { id: 6, title: { rendered: "Chris A." }, content: { rendered: "A polished sample that works well across different screen sizes." }, rating: 5 },
  { id: 7, title: { rendered: "Maya Chen" }, content: { rendered: "The sample pages are easy to navigate and understand." }, rating: 5 },
  { id: 8, title: { rendered: "Rafi S." }, content: { rendered: "A useful placeholder review while the feedback backend is offline." }, rating: 5 },
];

type MockProject = ProjectResponse & { kind: ShowcaseKind };

const projectRecords: MockProject[] = [
  { kind: "projects", id: 1, slug: "carepoint-health", title: { rendered: "CarePoint Health Portal" }, link: "/project-showcase/", "industry-type": [1], functionality: [101], tag_list: ["health", "appointments", "portal"], project_data: { featured_image: localImages[2], website_link: "#" }, _embedded: { "wp:term": [[{ id: 1, name: "Healthcare", slug: "healthcare", taxonomy: "industry-type" }, { id: 101, name: "Booking", slug: "booking", taxonomy: "functionality" }]] } },
  { kind: "projects", id: 2, slug: "northstar-store", title: { rendered: "Northstar Online Store" }, link: "/project-showcase/", "industry-type": [2], functionality: [102], tag_list: ["retail", "shop", "products"], project_data: { featured_image: localImages[4], website_link: "#" }, _embedded: { "wp:term": [[{ id: 2, name: "E-commerce", slug: "ecommerce", taxonomy: "industry-type" }, { id: 102, name: "Online Store", slug: "online-store", taxonomy: "functionality" }]] } },
  { kind: "projects", id: 3, slug: "brightpath-learning", title: { rendered: "BrightPath Learning" }, link: "/project-showcase/", "industry-type": [3], functionality: [103], tag_list: ["education", "courses", "learning"], project_data: { featured_image: localImages[3], website_link: "#" }, _embedded: { "wp:term": [[{ id: 3, name: "Education", slug: "education", taxonomy: "industry-type" }, { id: 103, name: "Learning Platform", slug: "learning-platform", taxonomy: "functionality" }]] } },
  { kind: "projects", id: 4, slug: "atlas-property", title: { rendered: "Atlas Property Group" }, link: "/project-showcase/", "industry-type": [4], functionality: [101], tag_list: ["real estate", "property", "listings"], project_data: { featured_image: localImages[0], website_link: "#" }, _embedded: { "wp:term": [[{ id: 4, name: "Real Estate", slug: "real-estate", taxonomy: "industry-type" }, { id: 101, name: "Booking", slug: "booking", taxonomy: "functionality" }]] } },
  { kind: "projects", id: 5, slug: "orbit-dashboard", title: { rendered: "Orbit SaaS Dashboard" }, link: "/project-showcase/", "industry-type": [5], functionality: [104], tag_list: ["saas", "analytics", "dashboard"], project_data: { featured_image: localImages[5], website_link: "#" }, _embedded: { "wp:term": [[{ id: 5, name: "Technology", slug: "technology", taxonomy: "industry-type" }, { id: 104, name: "Analytics", slug: "analytics", taxonomy: "functionality" }]] } },
  { kind: "demos", id: 101, slug: "medcare-clinic", title: { rendered: "MedCare Health Clinic" }, link: "/demo-showcase/", "industry-type": [10], functionality: [110], "demo-tags": [201], tag_list: ["medical", "booking", "clinic"], project_data: { featured_image: localImages[2], website_link: "#" }, _embedded: { "wp:term": [[{ id: 10, name: "Healthcare", slug: "healthcare", taxonomy: "industry-type" }, { id: 110, name: "Booking", slug: "booking", taxonomy: "functionality" }, { id: 201, name: "Medical", slug: "medical", taxonomy: "demo-tags" }]] } },
  { kind: "demos", id: 102, slug: "lumina-fashion", title: { rendered: "Lumina Fashion Store" }, link: "/demo-showcase/", "industry-type": [11], functionality: [111], "demo-tags": [202], tag_list: ["fashion", "shopify", "store"], project_data: { featured_image: localImages[4], website_link: "#" }, _embedded: { "wp:term": [[{ id: 11, name: "E-commerce", slug: "ecommerce", taxonomy: "industry-type" }, { id: 111, name: "Online Store", slug: "online-store", taxonomy: "functionality" }, { id: 202, name: "Fashion", slug: "fashion", taxonomy: "demo-tags" }]] } },
  { kind: "demos", id: 103, slug: "edupro-learning", title: { rendered: "EduPro Learning Platform" }, link: "/demo-showcase/", "industry-type": [12], functionality: [112], "demo-tags": [203], tag_list: ["education", "school", "lms"], project_data: { featured_image: localImages[3], website_link: "#" }, _embedded: { "wp:term": [[{ id: 12, name: "Education", slug: "education", taxonomy: "industry-type" }, { id: 112, name: "Learning Platform", slug: "learning-platform", taxonomy: "functionality" }, { id: 203, name: "Education", slug: "education", taxonomy: "demo-tags" }]] } },
  { kind: "demos", id: 104, slug: "haven-property", title: { rendered: "Haven Real Estate" }, link: "/demo-showcase/", "industry-type": [13], functionality: [113], "demo-tags": [204], tag_list: ["real estate", "property", "homes"], project_data: { featured_image: localImages[0], website_link: "#" }, _embedded: { "wp:term": [[{ id: 13, name: "Real Estate", slug: "real-estate", taxonomy: "industry-type" }, { id: 113, name: "Property Search", slug: "property-search", taxonomy: "functionality" }, { id: 204, name: "Property", slug: "property", taxonomy: "demo-tags" }]] } },
  { kind: "demos", id: 105, slug: "studio-north", title: { rendered: "Studio North Agency" }, link: "/demo-showcase/", "industry-type": [14], functionality: [114], "demo-tags": [205], tag_list: ["agency", "portfolio", "design"], project_data: { featured_image: localImages[1], website_link: "#" }, _embedded: { "wp:term": [[{ id: 14, name: "Agency", slug: "agency", taxonomy: "industry-type" }, { id: 114, name: "Portfolio", slug: "portfolio", taxonomy: "functionality" }, { id: 205, name: "Agency", slug: "agency", taxonomy: "demo-tags" }]] } },
];

export const getMockProjects = (kind: ShowcaseKind) => projectRecords.filter((project) => project.kind === kind);

export function getMockShowcaseFilters(kind: ShowcaseKind): ShowcaseFilterData {
  const posts = getMockProjects(kind);
  const getOptions = (taxonomy: "industry-type" | "functionality") => {
    const terms = new Map<number, { label: string; slug: string; count: number }>();
    for (const post of posts) {
      for (const term of post._embedded?.["wp:term"]?.flat() ?? []) {
        if (term.taxonomy !== taxonomy) continue;
        const option = terms.get(term.id) ?? { label: term.name, slug: term.slug, count: 0 };
        option.count += 1;
        terms.set(term.id, option);
      }
    }
    return [...terms].map(([id, term]) => ({ id, ...term }));
  };
  const tags = new Map<number, string>();
  if (kind === "demos") {
    for (const post of posts) {
      for (const term of post._embedded?.["wp:term"]?.flat() ?? []) {
        if (term.taxonomy === "demo-tags") tags.set(term.id, term.name);
      }
    }
  }
  return {
    countsAvailable: true,
    groups: [
      { taxonomy: "industry-type", name: kind === "demos" ? "Industry Type" : "Industry", options: getOptions("industry-type") },
      { taxonomy: "functionality", name: "Functionality", options: getOptions("functionality") },
    ],
    demoTagNames: Object.fromEntries(tags),
  };
}

const blogCategoryData: BlogCategory[] = [
  { id: 1, name: "Development", slug: "development", count: 2 },
  { id: 2, name: "E-commerce", slug: "e-commerce", count: 1 },
  { id: 3, name: "Business", slug: "business", count: 1 },
];

export const mockBlogArticles: BlogArticle[] = [
  { id: 1, slug: "building-a-fast-nextjs-site", title: "Building a Fast Next.js Site", excerpt: "A sample guide to keeping pages responsive and easy to maintain.", date: "2026-06-12T10:00:00", dateLabel: "Jun 12, 2026", image: localImages[5], imageAlt: "Sample web project", categoryIds: [1], categoryNames: ["Development"], author: "Sample Author", readingTime: "5 min read", content: "<h2>Start with the essentials</h2><p>This is sample article content used while the content service is offline. Keep pages focused, use reusable components, and review the experience on small screens.</p><h2>Measure and improve</h2><p>Use this placeholder article to preview the blog layout, sidebar, and typography with local content.</p>" },
  { id: 2, slug: "a-clearer-online-store", title: "Designing a Clearer Online Store", excerpt: "Sample ideas for organizing products and helping shoppers find what they need.", date: "2026-05-28T10:00:00", dateLabel: "May 28, 2026", image: localImages[4], imageAlt: "Sample online store", categoryIds: [2], categoryNames: ["E-commerce"], author: "Sample Author", readingTime: "4 min read", content: "<h2>Make browsing simple</h2><p>This placeholder shows how a sample commerce article is presented. Group products in a way that matches the way people shop.</p><p>Use clear labels, useful product details, and a focused checkout.</p>" },
  { id: 3, slug: "planning-a-small-business-website", title: "Planning a Small Business Website", excerpt: "A sample checklist for planning a practical business website.", date: "2026-05-06T10:00:00", dateLabel: "May 6, 2026", image: localImages[0], imageAlt: "Sample business website", categoryIds: [3], categoryNames: ["Business"], author: "Sample Author", readingTime: "3 min read", content: "<h2>Decide what the site should do</h2><p>This sample article is placeholder copy for the offline demo. Start with the key audience, the questions they have, and the action they should take.</p><p>Then build only the pages and features needed to support that goal.</p>" },
  { id: 4, slug: "reusable-ui-patterns", title: "Reusable UI Patterns for Product Teams", excerpt: "Sample notes on creating consistent interfaces with reusable patterns.", date: "2026-04-15T10:00:00", dateLabel: "Apr 15, 2026", image: localImages[3], imageAlt: "Sample learning platform", categoryIds: [1], categoryNames: ["Development"], author: "Sample Author", readingTime: "6 min read", content: "<h2>Build a shared language</h2><p>This placeholder content helps preview article pages when the CMS is disabled. Reusable patterns make common tasks feel familiar across a product.</p><p>Document the examples and improve them as the product grows.</p>" },
];

export const mockBlogCategories = blogCategoryData;
export const mockBlogPosts: BlogPost[] = mockBlogArticles.map((article) => ({
  id: article.id,
  slug: article.slug,
  title: article.title,
  excerpt: article.excerpt,
  date: article.date,
  dateLabel: article.dateLabel,
  image: article.image,
  imageAlt: article.imageAlt,
  categoryIds: article.categoryIds,
  categoryNames: article.categoryNames,
  author: article.author,
  readingTime: article.readingTime,
}));

export const mockHomePageData = {
  services: mockServices.slice(0, 6).map((service) => ({
    title: service.title.rendered,
    href: `/services/${service.slug}/`,
    description: service.service_data?.description ?? service.content.rendered,
    image: service.service_data?.image ?? undefined,
  })),
  projects: getMockProjects("projects").slice(0, 4),
  feedback: { items: mockFeedback.slice(0, 6), total: mockFeedback.length },
};
