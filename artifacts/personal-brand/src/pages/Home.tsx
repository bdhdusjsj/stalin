import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { MarqueeTicker } from "@/components/sections/MarqueeTicker";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { TechEcosystem } from "@/components/sections/TechEcosystem";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { CTABand } from "@/components/sections/CTABand";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { CursorGlow } from "@/components/ui/CursorGlow";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <CursorGlow />

      {!loading && (
        <div className="relative min-h-screen flex flex-col bg-background text-foreground">
          <Navbar />
          
          <main className="flex-1">
            <Hero />
            <MarqueeTicker />
            <Trust />
            <Services />
            <Projects />
            <TechEcosystem />
            <Process />
            <About />
            <Testimonials />
            <CTABand />
            <Blog />
            <Contact />
          </main>
          
          <Footer />
        </div>
      )}
    </>
  );
}
