import React, { useState, useContext } from "react";
import Button from "./Button";
import { Sun, Moon, Menu, X, ArrowRight } from "lucide-react";
import { navigateToSection } from "../assets/data";
import ThemeContext from "../store/theme.js";
import "../App.css";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "Services", id: "services" },
  { label: "Solutions", id: "solutions" },
  { label: "About", id: "aboutUs" },
  { label: "Contact", id: "contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme } = useContext(ThemeContext);

  const handleNav = (id) => {
    navigateToSection(id);
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Status Micro-Bar */}
      <div className="bg-[var(--bg-topbar)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
          <div className="flex items-center gap-2 truncate">
            <span
              className="w-2 h-2 rounded-full bg-[var(--status)] shrink-0 animate-pulse-dot"
              aria-hidden="true"
            />
            <span className="text-[var(--text-secondary)]">
              systems operational
            </span>
            <span className="hidden sm:inline opacity-50">·</span>
            <span className="hidden sm:inline">avg response 2–4h</span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline">
              mon–fri <span className="text-[var(--text-secondary)]">9am–6pm</span>
            </span>
            <span>
              operating{" "}
              <span className="text-[var(--text-secondary)]">remote · india</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand */}
            <button
              onClick={() => handleNav("hero")}
              className="flex items-center gap-2.5 cursor-pointer group outline-none"
            >
              <span className="w-8 h-8 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src="https://res.cloudinary.com/dqawto0z4/image/upload/v1767691631/logo_crop_vjfjnf.png"
                  alt="Dhilabs Logo"
                  className="w-7 h-7 object-contain"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-[var(--text)] group-hover:text-[var(--accent)] transition-colors whitespace-nowrap">
                Dhilabs
              </span>
              <span className="hidden sm:inline font-mono text-xs text-[var(--text-muted)] whitespace-nowrap">
                / solutions
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-7">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              <Button ariaLabel="Toggle theme">
                {theme ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
              <Button navigate={navigateToSection}>
                Get a Quote
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-2">
              <Button ariaLabel="Toggle theme">
                {theme ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
              <button
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
                className="w-9 h-9 rounded-md border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text)] cursor-pointer"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden bg-[var(--surface)] border-t border-[var(--border)]">
            <div className="flex flex-col px-6 py-5 gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className="text-left py-2.5 px-2 rounded-md text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 mt-2 border-t border-[var(--border)]">
                <Button navigate={handleNav} className="w-full py-2.5">
                  Get a Quote
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
