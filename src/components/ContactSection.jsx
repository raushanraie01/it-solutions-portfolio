import { Mail, Phone, Clock, Send } from "lucide-react";
import React from "react";
import { sendEmail } from "../utils/sendEmail.js";
import { FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

const inputClasses =
  "w-full bg-[var(--surface-elevated)] text-[var(--text)] placeholder:text-[var(--text-muted)] px-4 py-3.5 rounded-md border border-[var(--border-strong)] outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors text-sm";

export default function ContactSection() {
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
      className="bg-[var(--bg)] border-b border-[var(--border)] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP INTRO */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            <span className="w-2 h-2 bg-[var(--status)] rounded-full animate-pulse-dot" />
            § 09 · Get In Touch
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[var(--text)] leading-tight">
            Let's Build Something{" "}
            <span className="text-[var(--accent)]">Amazing Together</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Ready to transform your business with cutting-edge technology? Let's
            discuss your project and explore how we can help you achieve your
            digital goals.
          </p>
        </div>

        {/* BOTTOM GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: FORM */}
          <div className="lg:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border)] bg-[var(--surface-elevated)] font-mono text-[11px] text-[var(--text-muted)]">
              <span>~/dhilabs/project-brief</span>
              <span className="text-[var(--accent)]">new</span>
            </div>

            <div className="p-7 sm:p-9">
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--text)] mb-2">
                Start Your Project
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mb-8">
                Fill out the form below and we'll get back to you within 24
                hours.
              </p>

              <form onSubmit={handleSubmitForm} className="space-y-4">
                <input
                  name="fullName"
                  placeholder="Full Name *"
                  className={inputClasses}
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email Address *"
                  className={inputClasses}
                />

                <input
                  name="companyName"
                  placeholder="Company / Organization"
                  className={inputClasses}
                />

                <select name="service" className={inputClasses}>
                  <option>Select a service...</option>
                  <option>Web Development</option>
                  <option>App Development</option>
                  <option>Digital Marketing</option>
                  <option>UI/UX Design</option>
                  <option>SEO</option>
                  <option>Others</option>
                </select>

                <textarea
                  name="projectDetails"
                  rows="5"
                  placeholder="Please describe your project, goals, and any specific requirements..."
                  className={`${inputClasses} resize-none`}
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                >
                  Send Message
                  <Send size={15} />
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: CONTACT INFO */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Email */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-border)] p-6 flex items-start gap-4 transition-colors">
              <div className="w-11 h-11 shrink-0 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)]">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <h4 className="font-display font-semibold text-[var(--text)]">
                  Email Us
                </h4>
                <p className="text-sm text-[var(--text-muted)] mt-0.5">
                  Get a response within 24 hours
                </p>
                <a
                  href="mailto:dhilabs82@gmail.com"
                  className="inline-block font-mono text-sm text-[var(--accent)] hover:underline mt-2 break-all"
                >
                  dhilabs82@gmail.com
                </a>
              </div>
            </div>

            {/* Call */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--status)]/40 p-6 flex items-start gap-4 transition-colors">
              <div className="w-11 h-11 shrink-0 rounded-md border border-[var(--status)]/35 bg-[var(--status-soft)] flex items-center justify-center text-[var(--status)]">
                <Phone size={18} />
              </div>
              <div>
                <h4 className="font-display font-semibold text-[var(--text)]">
                  Call Us | WhatsApp
                </h4>
                <p className="text-sm text-[var(--text-muted)] mt-0.5">
                  Mon–Fri 9AM–6PM
                </p>
                <p className="font-mono text-sm text-[var(--status)] mt-2">
                  +91 6205013565
                </p>
                <p className="font-mono text-sm text-[var(--text-secondary)] mt-0.5">
                  +91 6207058960
                </p>
              </div>
            </div>

            {/* Quick Response */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-7 text-center">
              <div className="w-11 h-11 mx-auto mb-4 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)]">
                <Clock size={18} />
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text)] mb-2">
                Quick Response Guarantee
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                We typically respond within{" "}
                <span className="font-mono text-[var(--accent)] font-semibold">
                  2–4 hours
                </span>{" "}
                during business hours.
              </p>

              <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-5 pt-5 border-t border-[var(--border)] font-mono text-[11px] text-[var(--text-secondary)]">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[var(--status)] rounded-full" />
                  Free Consultation
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full" />
                  No Obligation Quote
                </span>
              </div>
            </div>

            {/* Social */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Follow Us
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://www.instagram.com/dhilabs_solutions/?igsh=MWNlMGk2empseGRlZA%3D%3D#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
                >
                  <FaInstagram size={15} />
                </a>

                <a
                  href="https://www.linkedin.com/in/dhilabs-solutions-ab4276394/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
                >
                  <FaLinkedinIn size={15} />
                </a>

                <span
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
                >
                  <FaGithub size={15} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
