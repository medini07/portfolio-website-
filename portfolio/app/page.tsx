import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

// Below-the-fold sections are lazy-loaded to keep the initial bundle light —
// none of them need to be interactive before the user has scrolled to them.
const About = dynamic(() => import("@/components/About").then((m) => m.About));
const Projects = dynamic(() => import("@/components/Projects").then((m) => m.Projects));
const Timeline = dynamic(() => import("@/components/Timeline").then((m) => m.Timeline));
const Contact = dynamic(() => import("@/components/Contact").then((m) => m.Contact));
const Footer = dynamic(() => import("@/components/Footer").then((m) => m.Footer));

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Timeline />
      <Contact />
      <Footer />
    </main>
  );
}
