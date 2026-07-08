import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import HowItWorks from "@/components/HowItWorks";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import Grain from "@/components/Grain";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <HowItWorks />
      <Menu />
      <Gallery />
      <Marquee dark />
      <Features />
      <Testimonials />
      <Visit />
      <Footer />
      <Grain />
    </>
  );
}
