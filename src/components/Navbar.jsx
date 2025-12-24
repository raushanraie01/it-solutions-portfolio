import React, { useState } from "react";
import Button from "./Button";
import { Sun, Moon, Menu, X } from "lucide-react";
import { navigateToSection } from "../assets/data";

function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false); // ⭐ added

  return (
    <nav
      className={`fixed top-0 left-0 right-0 ${
        theme ? "bg-gray-900/95" : "bg-white/95"
      } backdrop-blur-sm shadow-sm z-50`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* LOGO */}
<<<<<<< HEAD
          
          <div className="flex items-center">
            <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">DLS</span>
=======
          <div
            className="flex items-center cursor-pointer"
            onClick={() => navigateToSection("hero")}
          >
            <div className="w-50 h-50  rounded-lg flex items-center justify-center">
              {/* <span className="text-white font-bold text-xl">DLS</span> */}
              <img
                src="https://res.cloudinary.com/dqawto0z4/image/upload/v1766478114/logo_webp_pgjpqr.webp"
                alt=""
                // height="150px"
                // width="150px"
              />
>>>>>>> 0ed2ed8faecc89ba7750d86e2bdf059eb849b183
            </div>
            {/* <span
              className={`ml-3 font-bold text-xl ${
                theme ? "text-gray-100" : "text-black"
              } bg-gradient-to-r from-blue-600 via-blue-700 to-blue-600 bg-clip-text text-transparent`}
            >
              DhiLabs Solutions
            </span> */}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => navigateToSection("hero")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 transition-colors`}
            >
              Home
            </button>

            <button
              onClick={() => navigateToSection("services")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 transition-colors`}
            >
              Services
            </button>

            <button
              onClick={() => navigateToSection("solutions")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 transition-colors`}
            >
              Solutions
            </button>

            <button
              onClick={() => navigateToSection("aboutUs")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 transition-colors`}
            >
              About
            </button>

            {/* Theme Toggle */}
            <Button aria-label="Toggle theme" addTheme={setTheme}>
              {!theme ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            <Button navigate={navigateToSection}>Get a Quote</Button>
          </div>

          {/* Mobile Hamburger */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? (
              <X className={theme ? "text-white" : "text-black"} size={28} />
            ) : (
              <Menu className={theme ? "text-white" : "text-black"} size={28} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className={`md:hidden ${
            theme ? "bg-gray-900" : "bg-white"
          } shadow-lg ${theme ? "text-white" : "text-balck"}  `}
        >
          <div className="flex flex-col gap-4 px-6 py-6 ">
            <button
              onClick={() => {
                navigateToSection("hero");
                setOpen(false);
              }}
              className="hover:font-bold "
            >
              Home
            </button>

            <button
              onClick={() => {
                navigateToSection("services");
                setOpen(false);
              }}
              className="hover:font-bold "
            >
              Services
            </button>

            <button
              onClick={() => {
                navigateToSection("solutions");
                setOpen(false);
              }}
              className="hover:font-bold "
            >
              Solutions
            </button>

            <button
              onClick={() => {
                navigateToSection("aboutUs");
                setOpen(false);
              }}
              className="hover:font-bold "
            >
              About
            </button>
            <div className="flex justify-around">
              <Button aria-label="Toggle theme" addTheme={setTheme}>
                {!theme ? <Sun /> : <Moon />}
              </Button>

              <Button navigate={navigateToSection}>Get a Quote</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
