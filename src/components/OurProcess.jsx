import "../App.css";
import React, { useContext } from "react";
import ThemeContext from "../store/theme";

const steps = [
  {
    id: 1,
    title: "Discovery",
    description:
      "Understanding your business goals, challenges, and requirements.",
  },
  {
    id: 2,
    title: "Planning",
    description:
      "Creating a detailed roadmap with clear milestones and deliverables.",
  },
  {
    id: 3,
    title: "Development",
    description:
      "Building your solution with agile methodologies and best practices.",
  },
  {
    id: 4,
    title: "Launch & Support",
    description:
      "Deploying your solution and providing ongoing maintenance and support.",
  },
];

export default function OurProcess() {
  const { theme } = useContext(ThemeContext);
  return (
    <section className={`${theme ? "bg-[#030712]" : "bg-white"} py-20 px-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-6xl font-bold ${
              theme ? "text-white" : "text-gray-900"
            }`}
          >
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-800 bg-clip-text text-transparent">
              Our Process
            </span>{" "}
          </h2>
          <p className={`mt-4 ${theme ? "text-gray-400" : "text-gray-600"}`}>
            We follow a proven methodology to ensure successful project delivery
            every time.
          </p>
        </div>

        {/* Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`group relative rounded-2xl border p-8 transition-all duration-300
      ${theme ? "bg-slate-900 border-slate-800" : "bg-white border-gray-200"}
      hover:-translate-y-2 hover:shadow-blue-600/60 shadow-lg`}
            >
              {/* ANIMATED CONNECTOR (Desktop only, except last) */}
              {index !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-[-2.5rem] w-10 h-[3px] overflow-hidden rounded-full bg-slate-700">
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-flow" />
                </div>
              )}

              {/* Step Number */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-600 text-white text-lg font-semibold mb-6">
                {step.id}
              </div>

              {/* Title */}
              <h3
                className={`text-xl font-semibold mb-3 ${
                  theme ? "text-white" : "text-gray-900"
                }`}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                className={`text-sm leading-relaxed ${
                  theme ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
