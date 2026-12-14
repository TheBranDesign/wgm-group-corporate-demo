import type { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { productsData } from "@/data/products";
import { insightsData } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://wgm-group-corporate-demo.vercel.app";
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/capabilities",
    "/projects",
    "/products",
    "/insights",
    "/contact",
    "/consultation",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const dynamicRoutes = [
    ...servicesData.map((s) => `${baseUrl}/services/${s.slug}`),
    ...projectsData.map((p) => `${baseUrl}/projects/${p.slug}`),
    ...productsData.map((pr) => `${baseUrl}/products/${pr.slug}`),
    ...insightsData.map((a) => `${baseUrl}/insights/${a.slug}`),
  ].map((url) => ({
    url,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
