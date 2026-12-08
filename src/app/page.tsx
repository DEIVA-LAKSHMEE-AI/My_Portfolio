"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Badges from "@/components/sections/Badges";
import GitHub from "@/components/sections/GitHub";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

const LoadingScreen = dynamic(() => import("@/components/ui/LoadingScreen"), { ssr: false });
const AuroraBackground = dynamic(() => import("@/components/ui/AuroraBackground"), { ssr: false });

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <AuroraBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Badges />
          <GitHub />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
