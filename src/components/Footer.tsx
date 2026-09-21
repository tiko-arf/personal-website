import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#1E293B] bg-[#080E1A] px-6 py-8 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">

          {/* Brand */}
          <div>
            <a
              href="#top"
              className="text-lg font-bold tracking-[-0.03em]"
            >
              TIKO<span className="text-[#60A5FA]">.</span>
            </a>

            <p className="mt-2 text-xs text-[#64748B]">
              Accounting × Information Systems × Technology
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#94A3B8]">
            <a
              href="#about"
              className="transition hover:text-white"
            >
              About
            </a>

            <a
              href="#projects"
              className="transition hover:text-white"
            >
              Projects
            </a>

            <a
              href="#skills"
              className="transition hover:text-white"
            >
              Skills
            </a>

            <a
              href="#experience"
              className="transition hover:text-white"
            >
              Experience
            </a>

            <a
              href="#contact"
              className="transition hover:text-white"
            >
              Contact
            </a>
          </nav>

          {/* Back to top */}
          <a
            href="#top"
            className="flex items-center gap-2 text-xs font-medium text-[#94A3B8] transition hover:text-[#60A5FA]"
          >
            Back to top
            <ArrowUp size={15} strokeWidth={1.7} />
          </a>

        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#1E293B] pt-6 sm:flex-row sm:items-center">

          <p className="text-[10px] uppercase tracking-[0.15em] text-[#475569]">
            © 2026 Muhamad Tiko Arfa&apos;i
          </p>

          <p className="flex items-center gap-2 font-mono text-[10px] text-[#475569]">
            Designed & Built with
            <span className="text-[#60A5FA]">
              Next.js
            </span>
            <span>+</span>
            <span className="text-[#60A5FA]">
              TypeScript
            </span>
          </p>

        </div>

      </div>
    </footer>
  );
}