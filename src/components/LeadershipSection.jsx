import LeaderCard from "./LeaderCard";
import leaders from "../assets/leaders";

export default function LeadershipSection({ theme }) {
  return (
    <section className={`py-24 px-6 ${theme ? "bg-[#030712]" : "bg-gray-50"}`}>
      <div className="max-w-7xl mx-auto">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span
            className={`px-5 py-2 rounded-full ${
              theme ? "bg-white/10" : "bg-black"
            }   text-sm ${theme ? "text-gray-300" : "text-black"} `}
          >
            Our Leadership
          </span>
        </div>

        {/* Heading */}
        <h2
          className={`text-center text-4xl md:text-5xl font-extrabold ${
            theme ? "text-white" : "text-gray-900"
          }`}
        >
          Visionary{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Leadership at Dhilabs
          </span>
        </h2>

        {/* Subtitle */}
        <p
          className={`mt-6 max-w-3xl mx-auto text-center text-lg ${
            theme ? "text-gray-400" : "text-gray-600"
          }`}
        >
          The visionary leadership team at Dhilabs Solutions, committed to
          transforming businesses with strategic innovation and advanced
          technology.
        </p>

        {/* Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {leaders.map((leader) => (
            <LeaderCard key={leader.id} leader={leader} theme={theme} />
          ))}
        </div>
      </div>
    </section>
  );
}
