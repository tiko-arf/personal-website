
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    slug : "mako",
    number: "01",
    category: "Accounting Information System",
    title: "MAKO",
    subtitle: "Manajemen Toko",
    description:
      "A web-based accounting and inventory management system designed to help small businesses manage products, suppliers, purchases, sales, and financial reporting.",
    technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    type: "Web Application",
    image: "/images/projects/MAKO.png"
  },
  {
    slug : "abss-accounting-training",
    number: "02",
    category: "Accounting Education",
    title: "ABSS Trainer",
    subtitle: "Accounting Case Study",
    description:
      "A practical accounting training project introducing students to accounting concepts, ABSS software, and transaction-based case studies.",
    technologies: ["ABSS", "Accounting", "Case Study"],
    type: "Training Project",
    image: "/images/projects/ABSS.jpeg"
  },
  {
    slug: "nyireng-ngezuee",
    number: "03",
    category: "Entrepreneurship",
    title: "NYIRENG NGEZUEE",
    subtitle: "UMKM Food Business Project",
    description:
      "A group entrepreneurship project focused on developing a small food business through Business Model Canvas planning, product production, and direct sales of cheese-sauce cireng and pudding.",
    technologies: [
      "Business Model Canvas",
      "Product Development",
      "Production",
      "Sales",
    ],
    type: "Business Project",
    image: "/images/projects/NGEZUEE.jpeg"
     
  },
];

export default function ProjectsPreview() {
  return (
    <section
      id="projects"
      className="bg-[#F5F6F8] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.5fr_1fr]">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#2563EB]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
                Selected Work
              </p>
            </div>

            <p className="mt-4 font-mono text-xs text-[#94A3B8]">
              02 / 04
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-[#0B1220] sm:text-5xl lg:text-6xl">
              Projects that turn
              <br />
              <span className="text-[#2563EB]">
                ideas into systems.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#64748B]">
              A selection of projects combining accounting knowledge,
              business processes, system analysis, and technology.
            </p>
          </div>

        </div>

        {/* Projects */}
        <div className="mt-20 space-y-5">

          {projects.map((project) => (
            <article
              
              key={project.number}
              className="group relative overflow-hidden border border-[#CBD5E1] bg-white transition duration-300 hover:border-[#2563EB]"
            >
              <div className="grid lg:grid-cols-[120px_1fr_280px]">

                {/* Number */}
                <div className="hidden border-r border-[#E2E8F0] p-8 lg:block">
                  <span className="font-mono text-sm text-[#94A3B8]">
                    {project.number}
                  </span>
                </div>

                {/* Main Content */}
                <div className="p-7 sm:p-9 lg:p-10">

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                      {project.category}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />

                    <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#94A3B8]">
                      {project.type}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-6">

                    <div>
                      <h3 className="text-4xl font-bold tracking-[-0.04em] text-[#0B1220] sm:text-5xl">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#64748B]">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Mobile number */}
                    <span className="font-mono text-xs text-[#94A3B8] lg:hidden">
                      {project.number}
                    </span>

                  </div>

                  <p className="mt-6 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#64748B]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Project Visual */}
                <div className="relative min-h-[240px] overflow-hidden bg-[#0B1220] lg:min-h-full">

                  {/* Project Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-[#0B1220]/65 transition duration-300 group-hover:bg-[#0B1220]/45" />

                  {/* Grid Overlay */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `
                        linear-gradient(#FFFFFF 1px, transparent 1px),
                        linear-gradient(90deg, #FFFFFF 1px, transparent 1px)
                      `,
                      backgroundSize: "32px 32px",
                    }}
                  />

                  {/* Decorative Circle */}
                  <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full border border-[#2563EB]/50" />
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full border border-[#2563EB]/30" />

                  {/* Center Project Information */}
                  <div className="absolute inset-0 z-10 flex items-center justify-center">
                    <div className="text-center">

                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#CBD5E1]">
                        Project
                      </p>

                      <p className="mt-2 text-5xl font-bold tracking-[-0.05em] text-white">
                        {project.number}
                      </p>

                      <div className="mx-auto mt-4 h-px w-10 bg-[#2563EB]" />

                      <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-[#E2E8F0]">
                        {project.type}
                      </p>

                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="absolute bottom-6 right-6 z-20 flex h-11 w-11 items-center justify-center border border-white/30 text-white transition duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB]">
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.7}
                    />
                  </div>

                </div>

              </div>
            </article>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-[#CBD5E1] pt-7 sm:flex-row sm:items-center">

          <p className="max-w-xl text-sm leading-6 text-[#64748B]">
            More projects, experiments, and case studies will be added as
            I continue building.
          </p>

          <a
            href="/projects"
            className="group flex items-center gap-3 text-sm font-semibold text-[#0B1220] transition hover:text-[#2563EB]"
          >
            View All Projects

            <ArrowUpRight
              size={17}
              strokeWidth={1.7}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>
    </section>
  );
}