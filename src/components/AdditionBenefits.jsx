import { Zap, CheckCircle, Users, DollarSign } from "lucide-react";
import { useContext } from "react";
import ThemeContext from "../store/theme";

export default function WhyChooseEarlyZen() {
  const { theme } = useContext(ThemeContext);
  const features = [
    {
      title: "Fast Project Turnaround",
      desc: "Quick delivery timelines without sacrificing design quality or performance.",
      icon: Zap,
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      title: "Design & Development Expertise",
      desc: "Years of experience crafting modern, scalable, and user-focused websites.",
      icon: CheckCircle,
      gradient: "from-green-500 to-emerald-600",
    },
    {
      title: "Website Maintenance & Support",
      desc: "Continuous support, updates, and maintenance to keep your website running smoothly.",
      icon: Users,
      gradient: "from-orange-500 to-red-500",
    },
    {
      title: "Affordable & Transparent Pricing",
      desc: "High-quality website solutions with clear pricing and no hidden costs.",
      icon: DollarSign,
      gradient: "from-cyan-500 to-teal-600",
    },
  ];

  return (
    <section className={`${theme ? "bg-black" : "bg-white"} py-24 px-6 pd-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Glass Container */}
        <div className="rounded-3xl bg-gradient-to-br from-[#1e293b] to-[#0b1220] border border-white/10 px-10 py-16 shadow-xl">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Dhilabs Solutions?
              </span>
            </h2>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              We combine technical expertise with business insight to deliver
              solutions that drive real results.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Icon */}
                  <div
                    className={`mb-6 w-16 h-16 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${item.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={26} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
