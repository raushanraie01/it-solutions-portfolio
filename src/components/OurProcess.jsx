import "../App.css";
import React from "react";

const steps = [
  {
    id: 1,
    code: "01",
    title: "Discovery",
    description:
      "Understanding your business goals, challenges, and requirements.",
  },
  {
    id: 2,
    code: "02",
    title: "Planning",
    description:
      "Creating a detailed roadmap with clear milestones and deliverables.",
  },
  {
    id: 3,
    code: "03",
    title: "Development",
    description:
      "Building your solution with agile methodologies and best practices.",
  },
  {
    id: 4,
    code: "04",
    title: "Launch & Support",
    description:
      "Deploying your solution and providing ongoing maintenance and support.",
  },
];

export default function OurProcess() {
  return (
    <section className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            § 07 · Workflow
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight">
            Our <span className="text-[var(--accent)]">Process</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            We follow a proven methodology to ensure successful project delivery
            every time.
          </p>
        </div>

        {/* Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="group relative rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:border-[var(--accent-border)] p-8 transition-colors duration-200"
            >
              {/* Animated Connector (Desktop only) */}
              {index !== steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-1/2 -right-6 w-6 h-px overflow-hidden bg-[var(--border-strong)]"
                  aria-hidden="true"
                >
                  <span className="absolute inset-0 bg-[var(--accent)] animate-flow" />
                </div>
              )}

              {/* Step Number */}
              <div className="flex items-center justify-between mb-9">
                <div className="w-11 h-11 flex items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-sm font-semibold group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] transition-colors duration-200">
                  {step.code}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  phase {step.id}/4
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text)] mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
