import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.8 },
    { path: "/vacancies", priority: 0.9 },
    { path: "/organisations", priority: 0.8 },
    { path: "/professionals", priority: 0.8 },
    { path: "/contact", priority: 0.7 },
    { path: "/modern-slavery", priority: 0.2 },
  ];

  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified,
    changeFrequency: route.path === "/vacancies" ? "daily" : "monthly",
    priority: route.priority,
  }));
}
