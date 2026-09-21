import {
  ArrowUpRight,
  Calculator,
  Code2,
  Database,
} from "lucide-react";

const focusAreas = [
  {
    number: "01",
    icon: Calculator,
    title: "Accounting",
    description:
      "Understanding accounting processes, transactions, reporting, and how financial information supports business decisions.",
  },
  {
    number: "02",
    icon: Database,
    title: "Information Systems",
    description:
      "Analyzing business processes and designing structured systems, databases, and workflows.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Technology",
    description:
      "Turning system requirements into practical web applications using modern development tools.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-white px-6 py-20 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.35fr_1fr] lg:gap-10">

          {/* Section Label */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#2563EB] sm:w-8" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2563EB] sm:text-xs sm:tracking-[0.25em]">
                About Me
              </p>
            </div>

            <p className="mt-3 font-mono text-[10px] text-[#94A3B8] sm:mt-4 sm:text-xs">
              01 / 04
            </p>
          </div>

          {/* Main Introduction */}
          <div>
            <h2 className="max-w-4xl text-[2.5rem] font-bold leading-[1.02] tracking-[-0.045em] text-[#0B1220] sm:text-5xl lg:text-6xl">
              Where accounting
              <br />
              meets{" "}
              <span className="text-[#2563EB]">
                technology.
              </span>
            </h2>

            <p className="mt-6 max-w-3xl text-base leading-7 text-[#475569] sm:mt-8 sm:text-lg sm:leading-8">
              I&apos;m an Accounting Information Systems student interested in
              understanding how businesses work and how technology can turn
              complex processes into practical digital solutions.
            </p>
          </div>

        </div>

        {/* Focus Areas */}
        <div className="mt-16 sm:mt-20">

          {/* Focus Header */}
          <div className="mb-5 flex items-end justify-between sm:mb-6">

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8] sm:text-xs sm:tracking-[0.18em]">
                Core Areas
              </p>

              <h3 className="mt-1.5 text-lg font-bold text-[#0B1220] sm:mt-2 sm:text-xl">
                What I work with
              </h3>
            </div>

            <p className="hidden text-xs uppercase tracking-[0.15em] text-[#94A3B8] sm:block">
              Accounting / Systems / Technology
            </p>

          </div>

          {/* Cards */}
          <div className="grid gap-4 md:grid-cols-3">

            {focusAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.number}
                  className="group relative overflow-hidden border border-[#CBD5E1] bg-[#F8FAFC] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:bg-white sm:p-7"
                >

                  {/* Top */}
                  <div className="flex items-start justify-between">

                    <div className="flex h-10 w-10 items-center justify-center bg-[#EAF2FF] text-[#2563EB] sm:h-11 sm:w-11">
                      <Icon
                        size={19}
                        strokeWidth={1.7}
                      />
                    </div>

                    <span className="font-mono text-[10px] text-[#94A3B8] sm:text-xs">
                      {area.number}
                    </span>

                  </div>

                  {/* Content */}
                  <h4 className="mt-8 text-xl font-bold tracking-tight text-[#0B1220] sm:mt-10 sm:text-2xl">
                    {area.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-[#64748B] sm:mt-4 sm:min-h-[84px] sm:leading-7">
                    {area.description}
                  </p>

                  {/* Bottom */}
                  <div className="mt-7 flex items-center justify-between border-t border-[#E2E8F0] pt-4 sm:mt-8 sm:pt-5">

                    <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#94A3B8] sm:text-[10px] sm:tracking-[0.18em]">
                      Focus Area
                    </span>

                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.7}
                      className="text-[#2563EB] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </div>

                </div>
              );
            })}

          </div>
        </div>

        {/* Bottom Information */}
        <div className="mt-16 grid border-t border-[#CBD5E1] sm:mt-20 sm:grid-cols-3">

          {/* Approach */}
          <div className="border-b border-[#CBD5E1] py-6 sm:border-b-0 sm:pr-8 sm:py-7">

            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#94A3B8] sm:text-[10px] sm:tracking-[0.18em]">
              Approach
            </p>

            <p className="mt-2 text-sm font-semibold text-[#0B1220] sm:mt-3">
              Understand → Analyze → Build
            </p>

          </div>

          {/* Current Focus */}
          <div className="border-b border-[#CBD5E1] py-6 sm:border-b-0 sm:border-l sm:px-8 sm:py-7">

            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#94A3B8] sm:text-[10px] sm:tracking-[0.18em]">
              Current Focus
            </p>

            <p className="mt-2 text-sm font-semibold text-[#0B1220] sm:mt-3">
              Digital Business Systems
            </p>

          </div>

          {/* Based In */}
          <div className="py-6 sm:py-7 sm:pl-8">

            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#94A3B8] sm:text-[10px] sm:tracking-[0.18em]">
              Based In
            </p>

            <p className="mt-2 text-sm font-semibold text-[#0B1220] sm:mt-3">
              Indonesia
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}