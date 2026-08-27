import { Hero } from "@/components/Hero";
import { ValueProp } from "@/components/ValueProp";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Mixes } from "@/components/Mixes";
import { Quotes } from "@/components/Quotes";
import { ContactPanel } from "@/components/ContactPanel";
import { Footer } from "@/components/Footer";

export default function Home() {
  // No flex wrapper here: it fights the GSAP pin spacer in ProductShowcase.
  return (
    <main id="main" className="min-h-screen">
      <Hero />
      <ValueProp />
      <ProductShowcase />
      <Mixes />
      <Quotes />
      <ContactPanel />
      <Footer />
    </main>
  );
}
