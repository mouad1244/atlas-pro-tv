import type { MetadataRoute } from "next";

const baseUrl = "https://www.atlaspro-tv.online";
const paths = ["/", "/atlas-pro-ontv", "/prix-atlas-pro", "/telecharger-atlas-pro", "/installer-atlas-pro-smart-tv", "/aide/atlas-pro-ne-fonctionne-pas", "/aide/coupures-buffering-iptv"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency: "weekly", priority: path === "/" ? 1 : 0.8 }));
}
