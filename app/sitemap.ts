import type { MetadataRoute } from "next";
import site from "@/content/site.json";
import { breeds, foods } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.origin;
  const lastModified = new Date(site.verifiedDate);

  const staticRoutes = [
    "/",
    "/dogs/",
    "/cats/",
    "/foods/",
    "/consumables/",
    "/methodology/",
    "/about/",
    "/privacy/",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: p === "/" ? 1.0 : 0.8,
  }));

  const breedRoutes = breeds.map((b) => ({
    url: `${base}/${b.species === "dog" ? "dogs" : "cats"}/${b.slug}/`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const foodRoutes = foods.map((f) => ({
    url: `${base}/foods/${f.slug}/`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...breedRoutes, ...foodRoutes];
}
