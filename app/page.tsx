import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TradeMarquee from "@/components/TradeMarquee";
import ValueProps from "@/components/ValueProps";
import HowItWorks from "@/components/HowItWorks";
import Work from "@/components/Work";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <TradeMarquee />
      <ValueProps />
      <HowItWorks />
      <Work />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
