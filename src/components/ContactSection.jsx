import { Mail, Phone, MapPin, Clock } from "lucide-react";
// import React, { useState } from "react";
import { sendEmail } from "../utils/sendEmail.js";
import { FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function ContactSection({ theme }) {
  // const [formData, setFormData] = useState({
  //   fullName: "",
  //   email: "",
  //   companyName: "",
  //   projectDetails: "",
  // });

  const handleSubmitForm = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const projectDetails = formData.get("projectDetails");

    if (!fullName || !email || !projectDetails) {
      alert("Please fill in all required fields.");
      return;
    }
    //validating email's format
    if (
      !(
        email.includes("@") &&
        email.includes(".") &&
        email.lastIndexOf(".") > email.lastIndexOf("@")
      )
    ) {
      alert("Email should be valid, Ex.- abc@gmail.com");
      return;
    }

    try {
      await sendEmail(form);
      alert("Thank you for reaching out! We will contact you soon.");
      form.reset();
    } catch (error) {
      console.error("Email send error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <section
      id="contact"
      className={`min-h-screen ${
        theme ? " bg-black" : "bg-white"
      } py-24 px-6 flex flex-col items-center`}
    >
      {/* ================= TOP INTRO ================= */}
      <div className="w-full text-center mb-20">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1e293b] text-gray-300 text-sm mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
          Get In Touch
        </div>

        <h1
          className={`text-4xl md:text-5xl lg:text-6xl font-extrabold ${
            theme ? "text-white" : " text-black"
          }  leading-tight`}
        >
          Let's Build Something{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Amazing Together
          </span>
        </h1>

        <p className="max-w-3xl mx-auto mt-6 text-gray-400 text-lg leading-relaxed">
          Ready to transform your business with cutting-edge technology? Let's
          discuss your project and explore how we can help you achieve your
          digital goals.
        </p>
      </div>

      {/* ================= BOTTOM FLEX ROW ================= */}
      <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-14">
        {/* LEFT : FORM */}
        <div className="bg-gradient-to-br from-[#0f172a] to-[#020617] rounded-3xl p-10 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-3">
            Start Your Project
          </h2>
          <p className="text-gray-400 mb-10">
            Fill out the form below and we'll get back to you within 24 hours.
          </p>

          <form onSubmit={handleSubmitForm} className="space-y-6">
            {/* Name */}
            <input
              name="fullName"
              placeholder="Full Name *"
              className="w-full bg-[#1e293b] text-white px-5 py-4 rounded-xl border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Email */}
            <input
              name="email"
              type="email"
              placeholder="Email Address *"
              className="w-full bg-[#1e293b] text-white px-5 py-4 rounded-xl border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Company */}
            <input
              name="companyName"
              placeholder="Company / Organization"
              className="w-full bg-[#1e293b] text-white px-5 py-4 rounded-xl border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Service */}
            <select
              name="service"
              className="w-full bg-[#1e293b] text-white px-5 py-4 rounded-xl border border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Select a service...</option>
              <option>Web Development</option>
              <option>App Development</option>
              <option>Digital Marketing</option>
              <option>UI/UX Design</option>
              <option>SEO</option>
              <option>Others</option>
            </select>

            {/* Message */}
            <textarea
              name="projectDetails"
              rows="5"
              placeholder="Please describe your project, goals, and any specific requirements..."
              className="w-full bg-[#1e293b] text-white px-5 py-4 rounded-xl border border-gray-600 resize-none outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-semibold text-lg flex items-center justify-center gap-3 hover:opacity-90 transition"
            >
              Send Message
              <span className="border border-white/40 rounded-full w-6 h-6 flex items-center justify-center">
                ▲
              </span>
            </button>
          </form>
        </div>

        {/* RIGHT : CONTACT / INFO */}
        <div className="flex flex-col gap-8">
          {/* Email */}
          <div className="bg-linear-to-r from-[#0f172a] to-[#020617] rounded-2xl p-8 flex items-center gap-5 border border-blue-600/40">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Mail />
            </div>
            <div>
              <h4 className="text-white font-semibold">Email Us</h4>
              <p className="text-gray-400 text-sm">
                Get a response within 24 hours
              </p>
              <p className="text-blue-400 mt-1">dhilabs82@gmail.com</p>
            </div>
          </div>

          {/* Call */}
          <div className="bg-linear-to-r from-[#052e16] to-[#020617] rounded-2xl p-8 flex items-center gap-5 border border-green-600/40">
            <div className="w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center text-white">
              <Phone />
            </div>
            <div>
              <h4 className="text-white font-semibold">Call Us | WhatsApp</h4>
              <p className="text-gray-400 text-sm">Mon–Fri 9AM–6PM</p>
              <p className="text-green-400 mt-1">+91 6205013565</p>
              <p className="text-gray-400 mt-1">+91 6207058960</p>
            </div>
          </div>

          {/* Visit */}
          {/* <div className="bg-linear-to-r from-[#2e1065] to-[#020617] rounded-2xl p-8 flex items-center gap-5 border border-purple-600/40"> */}
          {/* <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center text-white">
              <MapPin />
            </div> */}
          {/* <div>
              <h4 className="text-white font-semibold"> Us</h4>
              <p className="text-gray-400 text-sm">Schedule an appointment</p>
              <p className="text-purple-400 mt-1">
                Noida
                <br />
                U.P, India
              </p>
            </div> */}
          {/* </div> */}

          {/* Quick Response */}
          <div className="bg-linear-to-br from-[#0f172a] to-[#020617] rounded-3xl p-10 text-center mt-6">
            <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-blue-600 flex items-center justify-center text-white">
              <Clock />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Quick Response Guarantee
            </h3>
            <p className="text-gray-300">
              We typically respond within{" "}
              <span className="text-blue-400 font-semibold">2–4 hours</span>{" "}
              during business hours.
            </p>

            <div className="flex justify-center gap-6 mt-6 text-sm">
              <span className="flex items-center gap-2 text-gray-200">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Free Consultation
              </span>
              <span className="flex items-center gap-2 text-gray-200">
                <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                No Obligation Quote
              </span>
            </div>
          </div>

          {/* Social */}
          <div className="text-center mt-4">
            <h4 className="text-white mb-4">Follow Us</h4>
            <div className="flex justify-center gap-5">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/dhilabs_solutions/?igsh=MWNlMGk2empseGRlZA%3D%3D#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaInstagram className="w-11 h-11 p-3 rounded-xl bg-[#1e293b] text-gray-300 hover:bg-blue-600 hover:text-white cursor-pointer transition" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/dhilabs-solutions-ab4276394/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-11 h-11 p-3 rounded-xl bg-[#1e293b] text-gray-300 hover:bg-blue-600 hover:text-white cursor-pointer transition" />
              </a>

              {/* GitHub */}

              <FaGithub className="w-11 h-11 p-3 rounded-xl bg-[#1e293b] text-gray-300 hover:bg-blue-600 hover:text-white cursor-pointer transition" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
