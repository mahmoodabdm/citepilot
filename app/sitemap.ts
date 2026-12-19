import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://citepilot-rho.vercel.app";
  const routes = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/apa",
    "/apa-7th",
    "/mla",
    "/chicago",
    "/chicago-author-date",
    "/harvard",
    "/ieee",
    "/bibtex",
    "/vancouver",
    "/acs",
    "/ama",
    "/apsa",
    "/cse",
  ];
  return routes.map((r) => ({
    url: base + r,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: r === "" ? 1 : 0.8,
  }));
}
