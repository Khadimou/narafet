import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Differentiation } from "@/components/Differentiation";
import { ProductVariants } from "@/components/ProductVariants";
import { Product } from "@/components/Product";
import { Benefits } from "@/components/Benefits";
import { HowToUse } from "@/components/HowToUse";
import { Comparison } from "@/components/Comparison";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main id="top" className="flex min-h-screen flex-col bg-narafet-egg">
      <Hero />
      <Problem />
      <Differentiation />
      <ProductVariants />
      <Product />
      <Benefits />
      <HowToUse />
      <Comparison />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}

