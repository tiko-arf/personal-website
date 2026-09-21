import {
  Calculator,
  Code2,
  Database,
  FileSpreadsheet,
  LayoutDashboard,
  Network,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Accounting",
    icon: Calculator,
    skills: [
      "Financial Accounting",
      "Accounting Information Systems",
      "Taxation",
      "Inventory Accounting",
      "ABSS",
    ],
  },
  {
    number: "02",
    title: "Systems & Database",
    icon: Database,
    skills: [
      "System Analysis",
      "ERD",
      "UML",
      "Database Design",
      "MySQL",
    ],
  },
  {
    number: "03",
    title: "Development",
    icon: Code2,
    skills: [
      "PHP",
      "Laravel",
      "Next.js",
      "React",
      "TypeScript",
    ],
  },
  {
    number: "04",
    title: "Tools & Workflow",
    icon: LayoutDashboard,
    skills: [
      "Git & GitHub",
      "VS Code",
      "Figma",
      "Microsoft Excel",
      "PowerPoint",
    ],
  },
];

const additionalSkills = [
  {
    icon: Network,
    title: "System Modeling",
    description:
      "Translating business processes into structured diagrams, database relationships, and system designs.",
  },
  {
    icon: FileSpreadsheet,
    title: "Data & Reporting",
    description:
      "Working with accounting data, spreadsheets, reports, and information needed for business analysis.",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[#CBD5E1] bg-white px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.5fr_1fr]">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#2563EB]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
                Skills
              </p>
            </div>

            <p className="mt-4 font-mono text-xs text-[#94A3B8]">
              03 / 04
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-[#0B1220] sm:text-5xl lg:text-6xl">
              The tools behind
              <br />
              the{" "}
              <span className="text-[#2563EB]">
                systems.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#64748B]">
              A combination of accounting knowledge, system analysis,
              database concepts, and web development tools.
            </p>
          </div>

        </div>

        {/* Skill Groups */}
        <div className="mt-20 grid gap-px border border-[#CBD5E1] bg-[#CBD5E1] sm:grid-cols-2">

          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.number}
                className="group bg-[#F8FAFC] p-7 transition hover:bg-white sm:p-9"
              >

                {/* Top */}
                <div className="flex items-start justify-between">

                  <div className="flex h-11 w-11 items-center justify-center bg-[#EAF2FF] text-[#2563EB]">
                    <Icon
                      size={20}
                      strokeWidth={1.7}
                    />
                  </div>

                  <span className="font-mono text-xs text-[#94A3B8]">
                    {group.number}
                  </span>

                </div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold tracking-tight text-[#0B1220]">
                  {group.title}
                </h3>

                {/* Skills */}
                <div className="mt-6 flex flex-wrap gap-2">

                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#475569]"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>
            );
          })}

        </div>

        {/* Additional Capabilities */}
        <div className="mt-16">

          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                Capabilities
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#0B1220]">
                Beyond the tools
              </h3>
            </div>

            <span className="hidden font-mono text-xs text-[#CBD5E1] sm:block">
              02 × 02
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">

            {additionalSkills.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-5 border border-[#CBD5E1] p-7"
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#0B1220] text-white">
                    <Icon
                      size={18}
                      strokeWidth={1.7}
                    />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#0B1220]">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-[#64748B]">
                      {item.description}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}