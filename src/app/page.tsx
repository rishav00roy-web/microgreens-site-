import { Hero } from "@/components/Hero";
import { ValueProp } from "@/components/ValueProp";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Plans } from "@/components/Plans";
import { Quotes } from "@/components/Quotes";
import { DeliveryCta } from "@/components/DeliveryCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  // No flex wrapper here: it fights the GSAP pin spacer in ProductShowcase.
  return (
    <main className="min-h-screen">
      <Hero />
      <ValueProp />
      <ProductShowcase />
      <Plans />
      <Quotes />
      <DeliveryCta />
      <Footer />
    </main>
  );
}
