import LeaderCard from "./LeaderCard";
import leaders from "../assets/leaders";

export default function LeadershipSection() {
  return (
    <section className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            § 08 · Our Leadership
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight">
            Visionary{" "}
            <span className="text-[var(--accent)]">Leadership at Dhilabs</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            The visionary leadership team at Dhilabs Solutions, committed to
            transforming businesses with strategic innovation and advanced
            technology.
          </p>
        </div>

        {/* Cards */}
        <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--border)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px">
          {leaders.map((leader) => (
            <LeaderCard key={leader.id} leader={leader} />
          ))}
        </div>
      </div>
    </section>
  );
}
