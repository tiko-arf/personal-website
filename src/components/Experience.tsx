import {
  GraduationCap,
  Store,
  Utensils,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    id: "family-store",
    year: "2019–2021 / 2024–Present",
    type: "Family Business",
    title: "Family Grocery Store",
    organization: "Family-Owned Business",
    icon: Store,
    description:
      "Helped support the day-to-day operations of a family-owned grocery store, including serving customers, handling cash transactions, managing merchandise, checking stock, and supporting daily business activities.",
    tags: ["Retail", "Cash Handling", "Stock Management", "Customer Service"],
  },
  {
    id: "food-coordinator",
    year: "2021–2024",
    type: "Organization / Responsibility",
    title: "Food Section Coordinator",
    organization: "Pondok Pesantren Al-Quranyy",
    icon: Utensils,
    description:
      "Responsible for managing the food section, including planning meal budgets, managing food supplies, coordinating meal preparation, and helping prepare meals for the students.",
    tags: ["Budget Management", "Food Planning", "Coordination", "Responsibility"],
  },
  {
    id: "higher-education",
    year: "2024–Present",
    type: "Higher Education",
    title: "Accounting Information Systems",
    organization: "University",
    icon: GraduationCap,
    description:
      "Studying accounting and information systems while continuously learning about business processes, technology, databases, and developing practical digital solutions through academic projects.",
    tags: ["Accounting", "Information Systems", "Technology", "Learning"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[#CBD5E1] bg-[#F8FAFC] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.4fr_1fr]">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#2563EB]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
                Experience
              </p>
            </div>

            <p className="mt-4 font-mono text-xs text-[#94A3B8]">
              04 / 05
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-[#0B1220] sm:text-5xl lg:text-6xl">
              Learning through{" "}
              <span className="text-[#2563EB]">
                real experience.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#64748B] sm:text-lg">
              From helping run a family business to managing responsibilities
              in a boarding school and studying accounting information systems.
            </p>
          </div>

        </div>

        {/* Experience List */}
        <div className="mt-16 border-t border-[#CBD5E1]">

          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <article
                key={experience.id}
                className="group grid border-b border-[#CBD5E1] py-8 transition-colors hover:bg-white md:grid-cols-[180px_56px_1fr] md:gap-6 lg:grid-cols-[220px_64px_1fr] lg:gap-8"
              >

                {/* Year */}
                <div className="mb-5 md:mb-0 md:pt-2 md:text-right">

                  <p className="font-mono text-sm font-semibold leading-6 text-[#0B1220]">
                    {experience.year}
                  </p>

                  <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#94A3B8]">
                    {experience.type}
                  </p>

                </div>

                {/* Icon */}
                <div className="mb-5 md:mb-0">

                  <div className="flex h-11 w-11 items-center justify-center border border-[#CBD5E1] bg-[#F8FAFC] text-[#2563EB] transition-all duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon
                      size={18}
                      strokeWidth={1.7}
                    />
                  </div>

                </div>

                {/* Content */}
                <div className="max-w-4xl">

                  <div className="flex items-start justify-between gap-6">

                    <div>

                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                        {experience.organization}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl">
                        {experience.title}
                      </h3>

                    </div>

                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.6}
                      className="mt-1 shrink-0 text-[#94A3B8] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#2563EB]"
                    />

                  </div>

                  <p className="mt-4 max-w-3xl text-sm leading-7 text-[#64748B] sm:text-base">
                    {experience.description}
                  </p>

                  {/* Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">

                    {experience.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#64748B]"
                      >
                        {tag}
                      </span>
                    ))}

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* Bottom Statement */}
        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-start sm:justify-between">

          <p className="max-w-2xl text-sm leading-7 text-[#64748B]">
            Building experience through real responsibilities, academic
            learning, and continuous exploration of accounting and technology.
          </p>

          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
            Business × Accounting × Technology
          </span>

        </div>

      </div>
    </section>
  );
}