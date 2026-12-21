import React from "react";
import {
  Code2,
  Bug,
  Megaphone,
  BarChart3,
  Palette,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { navigateToSection } from "../assets/data";

const services = [
  {
    icon: <Code2 size={18} />,
    tag: "WEB",
    title: "Web Development",
    desc: "We build fast, secure, and scalable web applications using modern technologies like React, Node.js, and cloud platforms, tailored to meet your business needs.",
  },
  {
    icon: <Bug size={18} />,
    tag: "OPS",
    title: "Debugging & Maintenance",
    desc: "Reliable debugging, performance optimization, and continuous maintenance services to ensure your applications run smoothly with minimal downtime.",
  },
  {
    icon: <Megaphone size={18} />,
    tag: "MKT",
    title: "Digital Marketing",
    desc: "Comprehensive digital marketing solutions including SEO, social media management, and campaign optimization to increase brand visibility and customer engagement.",
  },
  {
    icon: <BarChart3 size={18} />,
    tag: "DATA",
    title: "Data Analysis & Visualization",
    desc: "Data-driven insights through advanced analytics, reporting, and visualization to help you make informed business decisions and improve performance.",
  },
  {
    icon: <Palette size={18} />,
    tag: "UX",
    title: "UI/UX Design",
    desc: "User-centric UI/UX design services focused on creating intuitive, visually appealing, and engaging digital experiences that enhance usability.",
  },
  {
    icon: <Headphones size={18} />,
    tag: "IT",
    title: "IT Consulting & Support",
    desc: "Expert IT consulting and dedicated technical support to guide your digital transformation and provide long-term operational assistance.",
  },
];

const ServiceCard = () => {
  return (
    <section
      id="services"
      className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
              § 01 · Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight">
              Comprehensive IT{" "}
              <span className="text-[var(--accent)]">Services</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              From development to maintenance, we provide end-to-end solutions
              tailored to your business needs.
            </p>
          </div>

          <button
            onClick={() => navigateToSection("solutions")}
            className="self-start md:self-auto inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors cursor-pointer shrink-0 group"
          >
            View Solutions
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </div>

        {/* Architectural Shared-Border Grid */}
        <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--border)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-[var(--surface)] hover:bg-[var(--surface-hover)] p-8 sm:p-9 transition-colors duration-200 flex flex-col"
            >
              {/* Top row: Icon + Tag */}
              <div className="flex items-start justify-between mb-10">
                <div className="w-10 h-10 flex items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text)] group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)] transition-colors duration-200">
                  {service.icon}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-elevated)]">
                  {service.tag}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text)] mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCard;
