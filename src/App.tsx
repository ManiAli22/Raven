import { useState } from "react";
import Cursor from "./components/Cursor.js";
import Navbar from "./components/Navbar.js";
import Hero from "./components/Hero.js";
import StatsBar from "./components/StatsBar.js";
import Niche from "./components/Niche.js";
import Services from "./components/Services.js";
import Projects from "./components/Projects.js";
import Process from "./components/Process.js";
import Why from "./components/Why.js";
import Team from "./components/Team.js";
import Testimonials from "./components/Testimonials.js";
import CTA from "./components/CTA.js";
import Footer from "./components/Footer.js";
import ContactDrawer from "./components/ContactDrawer.js";
import { useReveal } from "./hooks/useReveal.js";

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Initialize the universal viewport reveal scroll animation system
  useReveal();

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <div className="raven-app">
      {/* Interactive premium custom cursor */}
      <Cursor />

      {/* Floating navigation bar */}
      <Navbar onOpenDrawer={handleOpenDrawer} />

      {/* Main interactive sections view stack */}
      <main id="main-scroller">
        <Hero onOpenDrawer={handleOpenDrawer} />
        <StatsBar />
        <Niche />
        <Services />
        <Projects />
        <Process />
        <Why />
        <Team />
        <Testimonials />
        <CTA onOpenDrawer={handleOpenDrawer} />
      </main>

      {/* Structured multi-column active footer */}
      <Footer onOpenDrawer={handleOpenDrawer} />

      {/* Slide-up contact intake and WhatsApp drawer */}
      <ContactDrawer isOpen={isDrawerOpen} onClose={handleCloseDrawer} />
    </div>
  );
}
