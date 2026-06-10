import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import About from "@/components/sections/About";
import Houses from "@/components/sections/Houses";
import SiteMap from "@/components/SiteMap";
import Gallery from "@/components/sections/Gallery";
import Location from "@/components/sections/Location";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Houses />
        <SiteMap />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
