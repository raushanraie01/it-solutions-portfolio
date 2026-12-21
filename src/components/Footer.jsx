import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { navigateToSection } from "../assets/data";

function Footer() {
  return (
    <footer className="bg-[var(--bg-topbar)] text-[var(--text-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-4">
        {/* Brand Section */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] flex items-center justify-center overflow-hidden shrink-0">
              <img
                src="https://res.cloudinary.com/dqawto0z4/image/upload/v1767691631/logo_crop_vjfjnf.png"
                alt="Dhilabs Logo"
                className="w-7 h-7 object-contain"
              />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight text-[var(--text)] leading-none">
                Dhilabs Solutions
              </h2>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                / engineering & it
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Transforming businesses through innovative Dhilabs Solutions and
            cutting-edge technology.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)] mb-5">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <button
                className="hover:text-[var(--text)] transition-colors cursor-pointer"
                onClick={() => navigateToSection("hero")}
              >
                Home
              </button>
            </li>
            <li>
              <button
                className="hover:text-[var(--text)] transition-colors cursor-pointer"
                onClick={() => navigateToSection("services")}
              >
                Services
              </button>
            </li>
            <li>
              <button
                className="hover:text-[var(--text)] transition-colors cursor-pointer"
                onClick={() => navigateToSection("solutions")}
              >
                Solutions
              </button>
            </li>
            <li>
              <button
                className="hover:text-[var(--text)] transition-colors cursor-pointer"
                onClick={() => navigateToSection("aboutUs")}
              >
                About Us
              </button>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)] mb-5">
            Services
          </h3>
          <ul className="space-y-3 text-sm">
            <li>Web Development</li>
            <li>Debugging & Maintenance</li>
            <li>Digital Marketing</li>
            <li>UI/UX Design</li>
            <li>IT Consulting & Support</li>
            <li>Data Analysis & Visualization</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)] mb-5">
            Contact Us
          </h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[var(--accent)] mt-1 shrink-0" />
              <p>Operating remotely across India.</p>
            </div>

            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-[var(--accent)] shrink-0" />
              <p className="font-mono text-xs">+91 6205013565 , 6207058960</p>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-[var(--accent)] shrink-0" />
              <a
                href="mailto:dhilabs82@gmail.com"
                className="font-mono text-xs hover:text-[var(--text)] transition-colors"
              >
                dhilabs82@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
          <span>
            © {new Date().getFullYear()} Dhilabs Solutions. All rights reserved.
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--status)]" />
            all systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
