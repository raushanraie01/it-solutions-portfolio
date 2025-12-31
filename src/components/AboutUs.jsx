import React, { useContext } from "react";
import ThemeContext from "../store/theme";

const AboutUs = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <section
      id="aboutUs"
      className={`${theme ? "bg-[#030712]" : "bg-white"} py-20 px-6 md:px-12`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <img
            src="https://res.cloudinary.com/dqawto0z4/image/upload/v1765647330/Collaborating_in_a_modern_workspace_fmxjrs.png" // replace with your image path
            alt="Team working together"
            className="w-full object-cover
            mt-12  h-full  rounded-2xl shadow-lg transition-all duration-500 ease-out
                hover:-translate-y-2
                hover:shadow-[0_0_40px_rgba(59,130,246,0.8)]
                hover:ring-1 hover:ring-blue-500/50
            "
          />
        </div>

        {/* Right Content */}
        <div>
          {/* Badge */}
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
            About Us
          </span>

          {/* Heading */}
          <h2
            className={`text-4xl font-bold ${
              theme ? "text-white" : "text-gray-900"
            } leading-tight mb-6`}
          >
            <span className="bg-linear-to-r from-blue-600 via-purple-600 to-pink-800 bg-clip-text text-transparent">
              Dhilabs Solutions
            </span>{" "}
          </h2>

          {/* Description */}
          <p
            className={`${
              theme ? "text-gray-400" : "text-gray-700"
            } mb-6 leading-relaxed`}
          >
            Dhilabs Solutions is a newly established IT services company
            committed to helping businesses grow in the digital era. With a
            skilled team of developers, designers, and technology enthusiasts,
            we deliver innovative and practical solutions that create real
            business impact.
          </p>

          <p
            className={`${
              theme ? "text-gray-400" : "text-gray-700"
            } mb-8 leading-relaxed`}
          >
            Our mission is to empower businesses with cutting-edge technology
            solutions that are scalable, secure, and tailored to their unique
            needs. We believe in building long-term partnerships based on trust,
            transparency, and exceptional results.
          </p>

          {/* Mission & Vision */}
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Mission */}
            <div
              className={`flex items-center gap-4 p-4 rounded-xl ${
                theme ? "bg-gray-800" : "bg-gray-50"
              } w-full`}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                🎯
              </div>
              <div>
                <h4
                  className={`font-semibold ${
                    theme ? "text-white" : "text-gray-900"
                  }`}
                >
                  Our Mission
                </h4>
                <p
                  className={`text-sm ${
                    theme ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Drive digital transformation
                </p>
              </div>
            </div>

            {/* Vision */}
            <div
              className={`flex items-center gap-4 p-4 rounded-xl ${
                theme ? "bg-gray-800" : "bg-gray-50"
              } w-full`}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                💡
              </div>
              <div>
                <h4
                  className={`font-semibold ${
                    theme ? "text-white" : "text-gray-900"
                  }`}
                >
                  Our Vision
                </h4>
                <p
                  className={`text-sm ${
                    theme ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Lead innovation globally
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
