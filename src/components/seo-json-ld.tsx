import { BLOG_ARTICLES, type BlogArticle } from "@/lib/blog";
import { FAQS, PLANS, SITE } from "@/lib/config";
import type { SeoPage } from "@/lib/seo-pages";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function HomeSeoJsonLd() {
  const organizationId = SITE.url + "/#organization";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": organizationId,
          name: SITE.name,
          url: SITE.url,
          logo: SITE.url + "/assets/logo-ontv.webp",
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: "+" + SITE.whatsappNumber,
            availableLanguage: ["fr"],
            areaServed: ["FR", "BE", "CH"],
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": SITE.url + "/#website",
          url: SITE.url,
          name: SITE.name,
          inLanguage: "fr-FR",
          publisher: { "@id": organizationId },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Abonnement Atlas Pro TV",
          serviceType: "Service de télévision sur Internet",
          url: SITE.url + "/#pricing",
          provider: { "@id": organizationId },
          areaServed: ["France", "Belgique", "Suisse", "Europe"],
          offers: PLANS.map((plan) => ({
            "@type": "Offer",
            name: plan.name + " — " + plan.duration + " — " + plan.screens,
            price: plan.price.replace(",", "."),
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: SITE.url + "/#pricing",
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }}
      />
    </>
  );
}

export function BlogIndexJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Conseils et guides " + SITE.name,
        url: SITE.url + "/blog",
        inLanguage: "fr-FR",
        publisher: { "@id": SITE.url + "/#organization" },
        blogPost: BLOG_ARTICLES.map((article) => ({
          "@type": "BlogPosting",
          headline: article.title,
          url: SITE.url + "/blog/" + article.slug,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
        })),
      }}
    />
  );
}

export function ArticleSeoJsonLd({ article }: { article: BlogArticle }) {
  const articleUrl = SITE.url + "/blog/" + article.slug;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          url: articleUrl,
          mainEntityOfPage: articleUrl,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          inLanguage: "fr-FR",
          keywords: article.keywords.join(", "),
          author: {
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
          },
          publisher: { "@id": SITE.url + "/#organization" },
          image: SITE.url + "/opengraph-image",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Accueil",
              item: SITE.url,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Blog",
              item: SITE.url + "/blog",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: article.title,
              item: articleUrl,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
    </>
  );
}

export function SeoLandingJsonLd({ page }: { page: SeoPage }) {
  const pageUrl = SITE.url + "/" + page.slug;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.title,
          description: page.description,
          url: pageUrl,
          inLanguage: "fr-FR",
          dateModified: page.updatedAt,
          isPartOf: { "@id": SITE.url + "/#website" },
          about: {
            "@type": "Service",
            name: "Atlas Pro ONTV",
            provider: { "@id": SITE.url + "/#organization" },
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Accueil",
              item: SITE.url,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: page.title,
              item: pageUrl,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
    </>
  );
}
