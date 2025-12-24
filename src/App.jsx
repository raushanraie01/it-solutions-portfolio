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
function App() {
  const [theme, setTheme] = useState(false);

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
      <Navbar theme={theme} setTheme={setTheme} />
      <HeroSection theme={theme} />
      <ServiceCard theme={theme} />
      <TechnologyStack theme={theme} />
      <AdditionBenefits theme={theme} />
      <SolutionCard theme={theme} />
      <AboutUs theme={theme} />
      <OurProcess theme={theme} />
      <LeadershipSection theme={theme} />
      <ContactSection theme={theme} />
      <Footer />
    </div>
  );
}
export default App;
