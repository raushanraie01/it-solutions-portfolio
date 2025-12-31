import {
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { useContext } from "react";
import ThemeContext from "../store/theme";
import { navigateToSection } from "../assets/data";
function Footer() {
  const { theme } = useContext(ThemeContext);
  return (
    <footer className="bg-linear-to-r from-[#030712] to-[#0e1a2f] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">
        {/* Brand Section */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-600 text-white font-bold px-3 py-2 rounded-lg">
              DLS
            </div>
            <h2 className="text-2xl font-semibold ">Dhilabs Solutions </h2>
          </div>

          <p className="text-gray-400 leading-relaxed mb-6">
            Transforming businesses through innovative Dhilabs Solutions and
            cutting-edge technology.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibolde mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li
              className="hover:text-white cursor-pointer"
              onClick={() => navigateToSection("hero")}
            >
              Home
            </li>
            <li
              className="hover:text-white cursor-pointer"
              onClick={() => navigateToSection("services")}
            >
              Services
            </li>
            <li
              className="hover:text-white cursor-pointer"
              onClick={() => navigateToSection("solutions")}
            >
              Solutions
            </li>
            <li
              className="hover:text-white cursor-pointer"
              onClick={() => navigateToSection("aboutUs")}
            >
              About Us
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold  mb-4">Services</h3>
          <ul className="space-y-3">
            <li>Web Development</li>
            {/* <li>E-commerce Solutions</li> */}
            <li>Debugging & Maintenance</li>
            <li>Digital Marketing</li>
            <li>UI/UX Design</li>
            <li>IT Consulting & Support</li>
            <li>Data Analysis & Visualization</li>
          </ul>
        </div>

        {/* Founders */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Founders</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white transition cursor-default">
              Raushan Kumar
            </li>
            <li className="hover:text-white transition cursor-default">
              Abhishek Pandey
            </li>
            <li className="hover:text-white transition cursor-default">
              Neeraj Shukla
            </li>
            <li className="hover:text-white transition cursor-default">
              Ayan Ali
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold  mb-4">Contact Us</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-blue-500 mt-1" />
              <p>Operating remotely across India.</p>
            </div>

            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-blue-500" />
              <p>+91 6205013565 , 6207058960</p>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-blue-500" />
              <p>dhilabs82@gmail.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-6 ">
        © 2025 Dhilabs Solutions. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
