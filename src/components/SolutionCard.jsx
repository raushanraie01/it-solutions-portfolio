import React from "react";
import { ArrowRight } from "lucide-react";
import { solutions, navigateToSection } from "../assets/data";

const SolutionCard = () => {
  return (
    <section
      id="solutions"
      className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
              § 04 · Platform Solutions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight">
              Custom Platform{" "}
              <span className="text-[var(--accent)]">Development</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We build powerful, scalable platforms tailored to your industry
              and business model.
            </p>
          </div>

          <button
            onClick={() => navigateToSection("contact")}
            className="self-start md:self-auto inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors cursor-pointer shrink-0 group"
          >
            Start a Project
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="group rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-border)] transition-colors duration-250 flex flex-col"
            >
              {/* Image with subtle studio treatment */}
              <div className="relative overflow-hidden border-b border-[var(--border)]">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-90 contrast-105"
                />
                <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded bg-[#0b0d11]/85 text-[#f5a641] border border-[#f5a641]/30 backdrop-blur-sm">
                  0{index + 1} · platform
                </span>
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col flex-1">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>

                <ul className="mt-6 pt-5 border-t border-[var(--border)] space-y-2.5">
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 w-1.5 h-1.5 bg-[var(--accent)] rounded-full shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionCard;
