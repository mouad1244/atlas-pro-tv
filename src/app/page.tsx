import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Pricing } from "@/components/pricing";
import { ContentShowcase } from "@/components/content-showcase";
import { Devices } from "@/components/devices";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { CtaBanner } from "@/components/cta-banner";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Pricing />
        <ContentShowcase />
        <Devices />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
