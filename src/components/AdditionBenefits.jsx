import { Zap, CheckCircle, Users, DollarSign } from "lucide-react";

const features = [
  {
    code: "SPEED",
    title: "Fast Project Turnaround",
    desc: "Quick delivery timelines without sacrificing design quality or performance.",
    icon: Zap,
  },
  {
    code: "CRAFT",
    title: "Design & Development Expertise",
    desc: "Years of experience crafting modern, scalable, and user-focused websites.",
    icon: CheckCircle,
  },
  {
    code: "CARE",
    title: "Website Maintenance & Support",
    desc: "Continuous support, updates, and maintenance to keep your website running smoothly.",
    icon: Users,
  },
  {
    code: "VALUE",
    title: "Affordable & Transparent Pricing",
    desc: "High-quality website solutions with clear pricing and no hidden costs.",
    icon: DollarSign,
  },
];

export default function AdditionBenefits() {
  return (
    <section className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            § 03 · Why Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight">
            Why Choose{" "}
            <span className="text-[var(--accent)]">Dhilabs Solutions?</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            We combine technical expertise with business insight to deliver
            solutions that drive real results.
          </p>
        </div>

        {/* Shared-Border Feature Grid */}
        <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--border)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-[var(--surface)] hover:bg-[var(--surface-hover)] p-8 transition-colors duration-200 flex flex-col"
              >
                <div className="flex items-start justify-between mb-9">
                  <div className="w-10 h-10 rounded-md flex items-center justify-center border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text)] group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)] transition-colors duration-200">
                    <Icon size={18} />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-elevated)]">
                    {item.code}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[var(--text)] mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
