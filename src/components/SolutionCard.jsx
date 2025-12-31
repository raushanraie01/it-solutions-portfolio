import React, { useContext } from "react";
import ThemeContext from "../store/theme";
import { ArrowRight } from "lucide-react";
import { solutions } from "../assets/data";

const SolutionCard = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <section
      id="solutions"
      className={`${theme ? "bg-[#1C2636]" : "bg-white"} py-10`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block mb-6 rounded-full bg-blue-100 px-5 py-2 text-sm font-medium text-blue-600">
              Platform Solutions
            </span>

            <h1
              className={`text-4xl md:text-6xl font-bold mb-6 ${
                theme ? "text-white" : "text-gray-900"
              }`}
            >
              Custom Platform{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-800 bg-clip-text text-transparent">
                Development
              </span>{" "}
            </h1>

            <p
              className={`text-lg max-w-3xl mx-auto ${
                theme ? "text-gray-300" : "text-gray-600"
              }`}
            >
              We build powerful, scalable platforms tailored to your industry
              and business model.
            </p>
          </div>
        </section>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((item, index) => (
            <div
              key={index}
              className={`
                group rounded-2xl overflow-hidden border transition-all duration-500 ease-out
                hover:-translate-y-2
                hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]
                hover:ring-1 hover:ring-blue-500/50
                ${
                  theme
                    ? "bg-[#1c2636] border-white/10"
                    : "bg-white border-gray-200"
                }
              `}
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <h3
                  className={`text-xl font-semibold ${
                    theme ? "text-white" : "text-gray-900"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-3 ${
                    theme ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {item.desc}
                </p>

                <ul className="mt-6 space-y-3">
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-3 ${
                        theme ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      <span className="mt-2 w-2 h-2 bg-blue-600 rounded-full"></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button className="mt-8 inline-flex items-center gap-2 text-blue-600 font-medium transition-all group-hover:gap-3">
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionCard;
