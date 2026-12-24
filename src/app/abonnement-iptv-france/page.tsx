import type { Metadata } from "next";
import { SeoLandingPage } from "@/components/seo-landing-page";
import { SEO_PAGE_MAP } from "@/lib/seo-pages";

const page = SEO_PAGE_MAP.get("abonnement-iptv-france")!;
export const metadata: Metadata = { title: page.title, description: page.description, alternates: { canonical: `/${page.slug}` }, openGraph: { title: page.title, description: page.description, url: `/${page.slug}` } };
export default function Page() { return <SeoLandingPage page={page} />; }
