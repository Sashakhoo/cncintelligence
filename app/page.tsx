import { getContent } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { About } from "@/components/sections/About";
import { AuditOffer } from "@/components/sections/AuditOffer";
import { Contact } from "@/components/sections/Contact";
import { Enablement } from "@/components/sections/Enablement";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { ManufacturingFocus } from "@/components/sections/ManufacturingFocus";
import { Nav } from "@/components/sections/Nav";
import { Process } from "@/components/sections/Process";
import { Portfolio } from "@/components/sections/Portfolio";
import { Products } from "@/components/sections/Products";
import { SelfCheckBand } from "@/components/sections/SelfCheckBand";
import { Services } from "@/components/sections/Services";
import { TopBar } from "@/components/sections/TopBar";

export default function HomePage() {
  const t = getContent();
  return (
    <>
      <JsonLd />
      <TopBar bar={t.topBar} />
      <Nav nav={t.nav} a11y={t.a11y} />
      <main id="main">
        <Hero hero={t.hero} />
        <Services services={t.services} />
        <ManufacturingFocus focus={t.manufacturing} />
        <Industries industries={t.industries} />
        <Portfolio portfolio={t.portfolio} />
        <Process process={t.process} />
        <Products products={t.products} />
        <AuditOffer audit={t.audit} />
        <SelfCheckBand />
        <About about={t.about} />
        {/*
          Testimonials slot — add only real, permissioned client quotes.
          <Testimonials testimonials={t.testimonials} />
        */}
        <Enablement enablement={t.enablement} />
        <Faq faq={t.faq} />
        <Contact contact={t.contact} />
      </main>
      <Footer footer={t.footer} nav={t.nav} a11y={t.a11y} />
    </>
  );
}
