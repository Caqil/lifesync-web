import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Modules } from "@/components/modules";
import { Stats } from "@/components/stats";
import { Pricing } from "@/components/pricing";
import { Faq } from "@/components/faq";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Modules />
      <Stats />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
