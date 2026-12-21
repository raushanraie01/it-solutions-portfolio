import { FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function LeaderCard({ leader }) {
  const { name, role, description, image, socials } = leader;

  const hasLinkedIn = socials?.linkedin && socials.linkedin !== "#";
  const hasGitHub = socials?.github && socials.github !== "#";

  return (
    <div className="group bg-[var(--surface)] hover:bg-[var(--surface-hover)] p-8 text-center transition-colors duration-200 flex flex-col justify-between">
      <div>
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-32 h-32 rounded-full p-1 border border-[var(--border-strong)] group-hover:border-[var(--accent-border)] bg-[var(--surface-elevated)] transition-colors duration-200">
            <img
              src={image}
              alt={name}
              onError={(e) => {
                e.currentTarget.src =
                  "https://ui-avatars.com/api/?name=" +
                  encodeURIComponent(name) +
                  "&background=f5a641&color=0b0d11&size=256";
              }}
              className="w-full h-full rounded-full object-cover object-top bg-[var(--surface-elevated)] transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Role Tag */}
        <span className="inline-block font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] mb-3">
          {role}
        </span>

        {/* Name */}
        <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[var(--text)]">
          {name}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      </div>

      {/* Socials */}
      <div className="flex justify-center gap-2.5 mt-7 pt-5 border-t border-[var(--border)]">
        {socials?.linkedin &&
          (hasLinkedIn ? (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on LinkedIn`}
              className="w-9 h-9 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
            >
              <FaLinkedinIn size={14} />
            </a>
          ) : (
            <span
              aria-label={`${name} LinkedIn`}
              className="w-9 h-9 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-muted)] opacity-60"
            >
              <FaLinkedinIn size={14} />
            </span>
          ))}

        {socials?.github &&
          (hasGitHub ? (
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on GitHub`}
              className="w-9 h-9 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
            >
              <FaGithub size={14} />
            </a>
          ) : (
            <span
              aria-label={`${name} GitHub`}
              className="w-9 h-9 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-muted)] opacity-60"
            >
              <FaGithub size={14} />
            </span>
          ))}
      </div>
    </div>
  );
}
