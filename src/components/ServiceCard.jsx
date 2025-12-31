import React, { useContext } from "react";
import {
  Code2,
  Bug,
  Megaphone,
  BarChart3,
  Palette,
  Headphones,
} from "lucide-react";
import ThemeContext from "../store/theme";
const services = [
  {
    icon: <Code2 size={28} />,
    title: "Web Development",
    desc: "We build fast, secure, and scalable web applications using modern technologies like React, Node.js, and cloud platforms, tailored to meet your business needs.",
  },
  {
    icon: <Bug size={28} />,
    title: "Debugging & Maintenance",
    desc: "Reliable debugging, performance optimization, and continuous maintenance services to ensure your applications run smoothly with minimal downtime.",
  },
  {
    icon: <Megaphone size={28} />,
    title: "Digital Marketing",
    desc: "Comprehensive digital marketing solutions including SEO, social media management, and campaign optimization to increase brand visibility and customer engagement.",
  },
  {
    icon: <BarChart3 size={28} />,
    title: "Data Analysis & Visualization",
    desc: "Data-driven insights through advanced analytics, reporting, and visualization to help you make informed business decisions and improve performance.",
  },
  {
    icon: <Palette size={28} />,
    title: "UI/UX Design",
    desc: "User-centric UI/UX design services focused on creating intuitive, visually appealing, and engaging digital experiences that enhance usability.",
  },
  {
    icon: <Headphones size={28} />,
    title: "IT Consulting & Support",
    desc: "Expert IT consulting and dedicated technical support to guide your digital transformation and provide long-term operational assistance.",
  },
];

const ServiceCard = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <section
      id="services"
      className={`${theme ? "bg-[#030712]" : "bg-white"} py-10 md:py-20`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium">
            Our Services
          </span>

          <h2
            className={`mt-6 text-3xl md:text-5xl font-bold ${
              theme ? "text-gray-100" : "text-gray-900"
            }`}
          >
            Comprehensive IT{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Services
            </span>{" "}
          </h2>

          <p
            className={`mt-4 ${
              theme ? "text-gray-400" : "text-gray-600"
            } text-lg`}
          >
            From development to maintenance, we provide end-to-end solutions
            tailored to your business needs.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              // className={``}
              className={`group
              // } p-8 rounded-2xl shadow-lg hover:shadow-2xl  ${
                theme ? "bg-[#0b1220]" : "bg-white"
              } overflow-hidden border transition-all duration-500 ease-out
                hover:-translate-y-2
                hover:shadow-[0_0_40px_rgba(59,130,246,0.75)]
                hover:ring-1 hover:ring-blue-500/50
                ${
                  theme
                    ? "bg-[#0e141f] border-white/10"
                    : "bg-white border-gray-200"
                }
              `}
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                {service.icon}
              </div>

              {/* Title */}
              <h3
                className={`mt-6 text-xl font-semibold ${
                  theme ? "text-gray-100" : "text-gray-900"
                }`}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className={`mt-3 ${
                  theme ? "text-gray-400" : "text-gray-600"
                } leading-relaxed`}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCard;
