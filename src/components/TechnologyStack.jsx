import React, { useContext } from "react";
import ThemeContext from "../store/theme";

const stacks = [
  {
    id: 1,
    title: "Frontend",
    tech: "React, Vue, Angular",
    label: "React",
    gradient: "from-sky-400 to-blue-600",
  },
  {
    id: 2,
    title: "Backend",
    tech: "Node.js, Python, .NET",
    label: "Node",
    gradient: "from-green-400 to-emerald-600",
  },
  {
    id: 3,
    title: "Cloud",
    tech: "AWS, Azure, GCP",
    label: "AWS",
    gradient: "from-pink-400 to-purple-600",
  },
  {
    id: 4,
    title: "Database",
    tech: "SQL, NoSQL, Redis",
    label: "DB",
    gradient: "from-orange-400 to-red-500",
  },
  {
    id: 5,
    title: "AI / ML",
    tech: "TensorFlow, PyTorch",
    label: "AI",
    gradient: "from-cyan-400 to-teal-600",
  },
  {
    id: 6,
    title: "DevOps",
    tech: "Docker, Kubernetes",
    label: "K8s",
    gradient: "from-violet-400 to-indigo-600",
  },
];

export default function TechnologyStack() {
  const { theme } = useContext(ThemeContext);
  return (
    <section
      className={`${
        theme
          ? "bg-linear-to-b from-[#020617] via-[#020617] to-black"
          : "bg-white"
      } py-24 px-6`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Container */}
        <div className="relative rounded-3xl border border-white/10 bg-linear-to-br from-white/5 to-white/0 backdrop-blur-xl p-14">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2
              className={`${
                theme ? "text-white" : "text-gray-700"
              } text-4xl md:text-5xl font-extrabold  tracking-tight`}
            >
              Fuelled by Modern,{" "}
              <span className="bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                Scalable Technologies
              </span>
            </h2>
            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              We leverage cutting-edge technologies to build robust, scalable,
              and future-ready digital solutions.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
            {stacks.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-3"
              >
                {/* Glow */}
                <div
                  className={`absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition duration-500 bg-gradient-to-r ${item.gradient}`}
                />

                {/* Card */}
                <div className="relative w-full rounded-2xl border border-white/10 bg-[#020617]/80 p-8 backdrop-blur-xl">
                  {/* Icon */}
                  <div
                    className={`mx-auto mb-6 w-16 h-16 rounded-2xl flex items-center justify-center text-white text-lg font-bold bg-gradient-to-br ${item.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    {item.label}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>

                  {/* Tech */}
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {item.tech}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
