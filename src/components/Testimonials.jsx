import { motion } from "framer-motion";
import testimonials from "../assets/testtimonialData";

function Testimonials() {
  return (
    <section className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            § 05 · Client Feedback
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight">
            What Our <span className="text-[var(--accent)]">Clients Say</span>
          </h2>
        </div>

        {/* Architectural Shared-Border Grid */}
        <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--border)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ backgroundColor: "var(--surface-hover)" }}
              transition={{ duration: 0.2 }}
              className="bg-[var(--surface)] p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  <span>quote 0{index + 1}</span>
                  <span className="text-[var(--accent)]">[VERIFIED]</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-8">
                  “{item.feedback}”
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-5 border-t border-[var(--border)]">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-md object-cover border border-[var(--border-strong)] grayscale-[25%]"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-[var(--text)] truncate">
                    {item.name}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                    {item.role}
                    {item.company ? ` · ${item.company}` : ""}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
