import { BLOG_ARTICLES } from "@/lib/blog";
import { SITE } from "@/lib/config";
import { SEO_PAGES } from "@/lib/seo-pages";

export const dynamic = "force-static";

type SitemapEntry = {
  path: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
};

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const entries: SitemapEntry[] = [
    { path: "", lastModified: "2026-10-16", changeFrequency: "weekly", priority: 1 },
    { path: "/blog", lastModified: "2026-10-16", changeFrequency: "weekly", priority: 0.85 },
    { path: "/a-propos", lastModified: "2026-10-16", changeFrequency: "monthly", priority: 0.55 },
    {
      path: "/politique-de-confidentialite",
      lastModified: "2026-10-12",
      changeFrequency: "yearly",
      priority: 0.2,
    },
    ...SEO_PAGES.map((page) => ({
      path: "/" + page.slug,
      lastModified: page.updatedAt,
      changeFrequency: "monthly" as const,
      priority: page.primaryCta === "pricing" ? 0.9 : 0.8,
    })),
    ...BLOG_ARTICLES.map((article) => ({
      path: "/blog/" + article.slug,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const body = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(SITE.url + entry.path)}</loc>
    <lastmod>${entry.lastModified}</lastmod>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority.toFixed(2)}</priority>
  </url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}
