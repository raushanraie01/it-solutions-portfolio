import React from "react";
import { Target, Lightbulb } from "lucide-react";

const AboutUs = () => {
  return (
    <section
      id="aboutUs"
      className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Image Frame */}
        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface-elevated)] font-mono text-[11px] text-[var(--text-muted)]">
              <span>~/dhilabs/team</span>
              <span className="text-[var(--accent)]">studio</span>
            </div>
            <div className="overflow-hidden">
              <img
                src="https://res.cloudinary.com/dqawto0z4/image/upload/v1765647330/Collaborating_in_a_modern_workspace_fmxjrs.png"
                alt="Team working together"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03] brightness-95"
              />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            § 06 · About Us
          </p>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight mb-6">
            Dhilabs <span className="text-[var(--accent)]">Solutions</span>
          </h2>

          <p className="text-base text-[var(--text-secondary)] mb-5 leading-relaxed">
            Dhilabs Solutions is a newly established IT services company
            committed to helping businesses grow in the digital era. With a
            skilled team of developers, designers, and technology enthusiasts,
            we deliver innovative and practical solutions that create real
            business impact.
          </p>

          <p className="text-base text-[var(--text-secondary)] mb-9 leading-relaxed">
            Our mission is to empower businesses with cutting-edge technology
            solutions that are scalable, secure, and tailored to their unique
            needs. We believe in building long-term partnerships based on trust,
            transparency, and exceptional results.
          </p>

          {/* Mission & Vision */}
          <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-px">
            {/* Mission */}
            <div className="flex items-start gap-4 p-6 bg-[var(--surface)] hover:bg-[var(--surface-hover)] transition-colors">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Target size={18} />
              </div>
              <div>
                <h4 className="font-display font-semibold text-[var(--text)]">
                  Our Mission
                </h4>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Drive digital transformation
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="flex items-start gap-4 p-6 bg-[var(--surface)] hover:bg-[var(--surface-hover)] transition-colors">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Lightbulb size={18} />
              </div>
              <div>
                <h4 className="font-display font-semibold text-[var(--text)]">
                  Our Vision
                </h4>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Lead innovation globally
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
