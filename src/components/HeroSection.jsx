import React, { useContext } from "react";
import { Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { navigateToSection } from "../assets/data";
import ThemeContext from "../store/theme";

const HeroSection = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <section
      id="hero"
      className={`mt-6 min-h-screen flex items-center relative overflow-hidden ${
        theme
          ? "bg-linear-to-br from-[#070E1B] via-[#0A1628] to-[#0D1B35]"
          : "bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium backdrop-blur-md border ${
              theme
                ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                : "bg-blue-100 text-blue-700 border-blue-200"
            }`}
          >
            <Zap size={16} />
            Innovative Dhilabs Solutions
          </motion.div>

          {/* Heading */}
          <motion.h1
            className={`mt-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${
              theme ? "text-gray-100" : "text-gray-900"
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Transform Your <br />
            <span className="bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Business
            </span>{" "}
            with <br />
            <span className={theme ? "text-gray-100" : "text-gray-900"}>
              Cutting-Edge
            </span>
            <br />
            <span className="bg-linear-to-r from-violet-600 via-blue-600 to-blue-800 bg-clip-text text-transparent">
              Technology
            </span>{" "}
          </motion.h1>

          {/* Description */}
          <motion.p
            className={`mt-6 max-w-xl text-lg ${
              theme ? "text-gray-400" : "text-gray-600"
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            We deliver world-class IT services and custom software solutions
            that drive growth, efficiency, and innovation for businesses of all
            sizes.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="mt-8 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              onClick={() => navigateToSection("contact")}
              className="group px-6 py-3 rounded-xl bg-linear-to-r from-blue-600 to-purple-600 text-white font-medium flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition"
              />
            </motion.button>

            <motion.button
              onClick={() => navigateToSection("services")}
              className={`px-6 py-3 rounded-xl border font-medium transition-all ${
                theme
                  ? "text-gray-200 border-white/20 hover:bg-white/10"
                  : "text-gray-800 border-gray-300 hover:border-blue-500 hover:shadow-lg"
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              View Services
            </motion.button>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Glow */}
          <motion.div
            className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 blur-3xl opacity-20 rounded-3xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.img
            src="https://res.cloudinary.com/dqawto0z4/image/upload/v1766478151/hero_webp_dgl1yh.webp"
            alt="Hero"
            className="relative w-full h-auto object-cover rounded-3xl shadow-2xl border border-blue-500/20"
            whileHover={{
              y: -8,
              boxShadow: "0 0 50px rgba(59,130,246,0.7)",
            }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
