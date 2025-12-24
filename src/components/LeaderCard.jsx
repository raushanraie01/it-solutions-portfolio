import { FaLinkedinIn, FaTwitter, FaGithub } from "react-icons/fa";

export default function LeaderCard({ leader, theme }) {
  const { name, role, description, image, socials, highlight } = leader;

  return (
    <div
      className={`relative rounded-3xl p-8 text-center transition-all duration-500 hover:-translate-y-3
      ${
        highlight
          ? "bg-gradient-to-br from-purple-500/20 to-indigo-500/10 border border-purple-400/30"
          : theme
          ? "bg-[#0b1220] border border-white/10"
          : "bg-white border border-gray-200"
      } hover:-translate-y-2
                hover:shadow-[0_0_40px_rgba(59,130,246,0.35)]
                hover:ring-1 hover:ring-blue-500/40 `}
    >
      {/* Avatar */}
      <div className="relative mb-6 flex justify-center ">
        <img
          src={image}
          alt={name}
          className="w-35 h-35 rounded-full overflow-hidden  border-4 border-purple-500/60 p"
        />
      </div>

      {/* Name */}
      <h3
        className={`text-xl font-semibold ${
          theme ? "text-white" : "text-gray-900"
        }`}
      >
        {name}
      </h3>

      {/* Role */}
      <p className="mt-1 text-sm text-purple-400 font-medium">{role}</p>

      {/* Description */}
      <p
        className={`mt-4 text-sm leading-relaxed ${
          theme ? "text-gray-400" : "text-gray-600"
        }`}
      >
        {description}
      </p>

      {/* Socials */}
      <div className="mt-6 flex justify-center gap-4">
        {socials.linkedin && (
          <a href={socials.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedinIn className="w-10 h-10 p-2 rounded-lg bg-white/10 hover:bg-blue-600 hover:text-white transition" />
          </a>
        )}
        {socials.twitter && (
          <a href={socials.twitter} target="_blank" rel="noreferrer">
            <FaTwitter className="w-10 h-10 p-2 rounded-lg bg-white/10 hover:bg-sky-500 hover:text-white transition" />
          </a>
        )}
        {socials.github && (
          <a href={socials.github} target="_blank" rel="noreferrer">
            <FaGithub className="w-10 h-10 p-2 rounded-lg bg-white/10 hover:bg-gray-700 hover:text-white transition" />
          </a>
        )}
      </div>
    </div>
  );
}
