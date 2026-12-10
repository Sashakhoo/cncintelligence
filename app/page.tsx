import { getContent } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { About } from "@/components/sections/About";
import { AuditOffer } from "@/components/sections/AuditOffer";
import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Nav } from "@/components/sections/Nav";
import { Process } from "@/components/sections/Process";
import { Products } from "@/components/sections/Products";
import { SelfCheckBand } from "@/components/sections/SelfCheckBand";
import { Services } from "@/components/sections/Services";
import { TopBar } from "@/components/sections/TopBar";
import { Training } from "@/components/sections/Training";

export default function HomePage() {
  const t = getContent();
  return (
    <>
      <JsonLd />
      <TopBar bar={t.topBar} />
      <Nav nav={t.nav} a11y={t.a11y} />
      <main id="main">
        <Hero hero={t.hero} />
        <AuditOffer audit={t.audit} />
        <Services services={t.services} />
        <Process process={t.process} />
        <About about={t.about} />
        <Cases cases={t.cases} />
        <Industries industries={t.industries} />
        <SelfCheckBand />
        <Products products={t.products} />
        {/*
          Testimonials slot — add only real, permissioned client quotes.
          <Testimonials testimonials={t.testimonials} />
        */}
        <Training training={t.training} />
        <Faq faq={t.faq} />
        <Contact contact={t.contact} />
      </main>
      <Footer footer={t.footer} nav={t.nav} a11y={t.a11y} />
    </>
  );
}
