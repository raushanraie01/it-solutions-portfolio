import React, { useState, useEffect } from "react";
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
import LeadershipSection from "./components/LeadershipSection.jsx";
import ThemeProvider from "./components/ThemeProvider.jsx";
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
    <div>
      <ThemeProvider>
        <Navbar />
        <HeroSection />
        <ServiceCard />
        <TechnologyStack />
        <AdditionBenefits />
        <SolutionCard />
        <AboutUs />
        <OurProcess />
        <LeadershipSection />
        <ContactSection />
        <Footer />
      </ThemeProvider>
    </div>
  );
}
export default App;
