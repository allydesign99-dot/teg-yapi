import Footer from "@/components/Footer";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Projects from "../components/Projects";
import Partners from "@/components/Partners";
import CTA from "@/components/CTA";
export default function Home() {
  return (
    <>
  <Navbar />
  <Hero />
  <About />
  <Services />
  <Stats />
  <Projects />
  <Partners />
  <CTA />
  <Footer />
</>
  );
}
