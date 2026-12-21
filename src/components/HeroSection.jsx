import React, { useContext } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { navigateToSection } from "../assets/data";
import ThemeContext from "../store/theme";
import "../App.css";

const HeroSection = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <section
      id="hero"
      className="relative pt-24 min-h-screen flex items-center overflow-hidden bg-[var(--bg)] border-b border-[var(--border)]"
    >
      {/* Subtle architectural grid background */}
      <div
        className="absolute inset-0 studio-grid-bg pointer-events-none"
        aria-hidden="true"
      />
      {/* Top & bottom ambient fade */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 72% 50%, var(--accent-soft), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
        style={{
          background: "linear-gradient(to top, var(--bg), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            {/* Monospace Eyebrow Breadcrumb */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[var(--text-muted)] mb-8">
              <span>dhilabs · solutions</span>
              <span className="opacity-40">/</span>
              <span className="text-[var(--text-secondary)]">
                Innovative Dhilabs Solutions
              </span>
            </div>

            {/* Heading */}
            <motion.h1
              className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[66px] font-bold tracking-[-0.035em] leading-[1.06] text-[var(--text)]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              Transform Your <br />
              <span className="text-[var(--accent)]">Business</span> with{" "}
              <br />
              Cutting-Edge <br />
              <span className="text-[var(--accent)]">Technology</span>
              <span className="text-[var(--text)]">.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
            >
              We deliver world-class IT services and custom software solutions
              that drive growth, efficiency, and innovation for businesses of
              all sizes.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="mt-9 flex flex-wrap items-center gap-3.5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
            >
              <button
                onClick={() => navigateToSection("contact")}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                Get Started
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>

              <button
                onClick={() => navigateToSection("services")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[var(--surface)] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[var(--text)] text-sm font-medium transition-colors duration-200 cursor-pointer"
              >
                View Services
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT: AMBER COLOR-MATCHED MOVING GLOBE IN TERMINAL FRAME */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
          >
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
              {/* Terminal Frame Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--surface-elevated)]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  ~/dhilabs/globe — live
                </span>
                <span className="font-mono text-[11px] text-[var(--accent)]">
                  active
                </span>
              </div>

              {/* Globe Viewport */}
              <div className="relative aspect-square w-full flex items-center justify-center overflow-hidden p-5 sm:p-7">
                {/* Ambient radial glow matching amber accent */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: theme
                      ? "radial-gradient(circle at center, rgba(245,166,65,0.18) 0%, rgba(245,166,65,0.05) 38%, transparent 70%)"
                      : "radial-gradient(circle at center, rgba(217,119,6,0.13) 0%, rgba(217,119,6,0.03) 40%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />

                {/* Orbital decorative rings */}
                <div
                  className="absolute w-[84%] h-[84%] rounded-full border border-[var(--border)] pointer-events-none animate-orbit-slow"
                  aria-hidden="true"
                >
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
                </div>
                <div
                  className="absolute w-[94%] h-[94%] rounded-full border border-dashed border-[var(--border)] opacity-70 pointer-events-none animate-orbit-reverse"
                  aria-hidden="true"
                />

                {/* Color-matched moving globe wrapper */}
                {theme ? (
                  /* DARK MODE: Screen-blend black background away, multiply white/gray earth with exact amber */
                  <div
                    className="relative w-[82%] h-[82%] rounded-full overflow-hidden flex items-center justify-center bg-black globe-mask"
                    style={{ mixBlendMode: "screen" }}
                  >
                    <video
                      key="dark-globe"
                      src="https://res.cloudinary.com/dqawto0z4/video/upload/v1767691743/earth-rotation_gvcg6r.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover scale-110"
                      style={{
                        filter:
                          "grayscale(100%) contrast(1.4) brightness(0.95)",
                      }}
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(circle at 38% 35%, #ffcb7d 0%, #f5a641 55%, #b96e14 100%)",
                        mixBlendMode: "multiply",
                      }}
                    />
                  </div>
                ) : (
                  /* LIGHT MODE: Multiply-blend white background away, screen-tint dark earth with warm amber */
                  <div
                    className="relative w-[82%] h-[82%] rounded-full overflow-hidden flex items-center justify-center bg-white globe-mask"
                    style={{ mixBlendMode: "multiply" }}
                  >
                    <video
                      key="light-globe"
                      src="https://res.cloudinary.com/dqawto0z4/video/upload/v1768594364/white-earth_huzl2z.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover scale-110"
                      style={{
                        filter:
                          "grayscale(100%) contrast(1.3) brightness(1.06)",
                      }}
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: "#c97410",
                        mixBlendMode: "screen",
                      }}
                    />
                  </div>
                )}

                {/* Tiny corner coordinates */}
                <span className="absolute top-3.5 left-4 font-mono text-[10px] text-[var(--text-muted)] tracking-wider">
                  20.59° N
                </span>
                <span className="absolute bottom-3.5 right-4 font-mono text-[10px] text-[var(--text-muted)] tracking-wider">
                  78.96° E
                </span>
              </div>

              {/* Terminal Footer Line */}
              <div className="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--surface-elevated)] font-mono text-[11px] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-[var(--status)]">[OK]</span>
                  <span className="text-[var(--text-secondary)] truncate">
                    operating remotely across india
                  </span>
                </div>
                <span className="text-[var(--text-muted)] shrink-0">24/7</span>
              </div>
            </div>

            <p className="mt-3 text-right font-mono text-[11px] text-[var(--text-muted)]">
              live global view · dhilabs solutions
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
