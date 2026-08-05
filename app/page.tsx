import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";

export default function Home() {
  return (
    <>
      <Navbar />
<Hero />
<About />
<Services />
<Stats />
<Projects />
    </>
  );
}