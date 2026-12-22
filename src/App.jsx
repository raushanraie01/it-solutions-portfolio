import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServiceCard from "./components/ServiceCard";
import SolutionCard from "./components/SolutionCard";
import Footer from "./components/Footer";
import AdditionBenefits from "./components/AdditionBenefits";
import AboutUs from "./components/AboutUs";
import OurProcess from "./components/OurProcess";
import ContactSection from "./components/ContactSection";
import TechnologyStack from "./components/TechnologyStack";
import { isProjectsPage } from "./assets/data";
import ThemeProvider from "./components/ThemeProvider.jsx";
import Testimonials from "./components/Testimonials.jsx";

function App() {
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <Navbar />
        {isProjectsPage ? (
          <main>
            <SolutionCard expanded />
          </main>
        ) : (
          <main>
            <HeroSection />
            <ServiceCard />
            <TechnologyStack />
            <AdditionBenefits />
            <SolutionCard />
            <Testimonials />
            <AboutUs />
            <OurProcess />
            <ContactSection />
          </main>
        )}
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
