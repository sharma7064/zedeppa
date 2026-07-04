import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.zedeppa.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/orchards", "/apples", "/journey", "/order"];
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
