import React from "react";

const stacks = [
  {
    id: 1,
    index: "01",
    title: "Frontend",
    tech: "React, Vue, Angular",
    label: "React",
  },
  {
    id: 2,
    index: "02",
    title: "Backend",
    tech: "Node.js, Python, .NET",
    label: "Node",
  },
  {
    id: 3,
    index: "03",
    title: "Cloud",
    tech: "AWS, Azure, GCP",
    label: "AWS",
  },
  {
    id: 4,
    index: "04",
    title: "Database",
    tech: "SQL, NoSQL, Redis",
    label: "DB",
  },
  {
    id: 5,
    index: "05",
    title: "AI / ML",
    tech: "TensorFlow, PyTorch",
    label: "AI",
  },
  {
    id: 6,
    index: "06",
    title: "DevOps",
    tech: "Docker, Kubernetes",
    label: "K8s",
  },
];

export default function TechnologyStack() {
  return (
    <section className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            § 02 · Technology Stack
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight">
            Fuelled by Modern,{" "}
            <span className="text-[var(--accent)]">Scalable Technologies</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            We leverage cutting-edge technologies to build robust, scalable, and
            future-ready digital solutions.
          </p>
        </div>

        {/* Shared-Border Grid */}
        <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--border)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-px">
          {stacks.map((item) => (
            <div
              key={item.id}
              className="group bg-[var(--surface)] hover:bg-[var(--surface-hover)] p-7 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {item.index}
                  </span>
                  <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] transition-colors duration-200">
                    {item.label}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-[var(--text)] mb-2">
                  {item.title}
                </h3>

                <p className="font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.tech}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
