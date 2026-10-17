import { BLOG_ARTICLES } from "@/lib/blog";
import { SITE } from "@/lib/config";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const items = BLOG_ARTICLES.map((article) => {
    const url = SITE.url + "/blog/" + article.slug;
    return (
      "<item>" +
      "<title>" + escapeXml(article.title) + "</title>" +
      "<link>" + url + "</link>" +
      "<guid isPermaLink=\"true\">" + url + "</guid>" +
      "<description>" + escapeXml(article.description) + "</description>" +
      "<pubDate>" + new Date(article.publishedAt + "T12:00:00Z").toUTCString() + "</pubDate>" +
      "</item>"
    );
  }).join("");

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<rss version="2.0"><channel>' +
    "<title>" + escapeXml(SITE.name + " — Guides et conseils") + "</title>" +
    "<link>" + SITE.url + "/blog</link>" +
    "<description>Guides d’installation, conseils IPTV et applications Atlas Pro TV.</description>" +
    "<language>fr-FR</language>" +
    "<lastBuildDate>" + new Date("2026-10-12T12:00:00Z").toUTCString() + "</lastBuildDate>" +
    items +
    "</channel></rss>";

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
