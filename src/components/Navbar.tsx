"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#CBD5E1] bg-[#F8FAFC]/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo */}
        <a
          href="#top"
          onClick={() => setIsOpen(false)}
          className="group flex items-center gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center bg-[#0B1220] text-xs font-bold text-white transition-colors duration-200 group-hover:bg-[#2563EB]">
            TA
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.08em] text-[#0B1220]">
              TIKO<span className="text-[#2563EB]">.</span>
            </p>

            <p className="hidden text-[9px] font-medium uppercase tracking-[0.18em] text-[#64748B] sm:block">
              Accounting × Systems
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">

          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[#475569] transition-colors duration-200 hover:text-[#2563EB]"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="ml-2 bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2563EB]"
          >
            Let&apos;s Talk
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center border border-[#CBD5E1] bg-[#F8FAFC] text-[#0B1220] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB] md:hidden"
        >
          {isOpen ? (
            <X size={20} strokeWidth={1.8} />
          ) : (
            <Menu size={20} strokeWidth={1.8} />
          )}
        </button>

      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-[#CBD5E1] bg-[#F8FAFC] transition-all duration-300 md:hidden ${
          isOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-2">

          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between py-4 text-sm font-medium text-[#475569] transition-colors duration-200 hover:text-[#2563EB] ${
                index !== navItems.length - 1
                  ? "border-b border-[#E2E8F0]"
                  : ""
              }`}
            >
              <span>{item.label}</span>

              <span className="font-mono text-[9px] text-[#94A3B8]">
                0{index + 1}
              </span>
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-5 flex items-center justify-center bg-[#0B1220] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2563EB]"
          >
            Let&apos;s Talk
          </a>

        </div>
      </div>
    </header>
  );
}