import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Pricing } from "@/components/pricing";
import { ContentShowcase } from "@/components/content-showcase";
import { Devices } from "@/components/devices";
import { AppDownloads } from "@/components/app-downloads";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { CtaBanner } from "@/components/cta-banner";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { HomeSeoJsonLd } from "@/components/seo-json-ld";
import { SeoGuides } from "@/components/seo-guides";

export default function Home() {
  return (
    <>
      <HomeSeoJsonLd />
      <SiteHeader />
      <main>
        <Hero />
        <Pricing />
        <ContentShowcase />
        <Devices />
        <AppDownloads />
        <Testimonials />
        <Faq />
        <SeoGuides />
        <CtaBanner />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
