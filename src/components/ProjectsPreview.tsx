
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import projects from "@/data/projects";

const projectImages: Record<string, string> = {
  mako: "/images/projects/MAKO.png",
  "abss-accounting-training": "/images/projects/ABSS.jpeg",
  "nyireng-ngezuee": "/images/projects/NGEZUEE.jpeg",
};

const previewProjects = [
  projects.find((project) => project.slug === "mako"),
  projects.find((project) => project.slug === "nyireng-ngezuee"),
  projects.find((project) => project.slug === "abss-accounting-training"),
].filter((project) => project !== undefined);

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
              01 / 03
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

          {previewProjects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block"
            >
              <article className="overflow-hidden border border-[#CBD5E1] bg-white transition duration-300 hover:border-[#2563EB]">
                <div className="grid lg:grid-cols-[110px_1fr_300px]">

                  {/* Number */}
                  <div className="hidden border-r border-[#E2E8F0] p-8 lg:block">
                    <span className="font-mono text-sm text-[#94A3B8]">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-7 sm:p-9 lg:p-10">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                        {project.category}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />

                      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
                        {project.type}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />

                      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
                        {project.year}
                      </span>
                    </div>

                    <div className="mt-6 flex items-start justify-between gap-5">
                      <div>
                        <h3 className="text-4xl font-bold tracking-[-0.04em] text-[#0B1220] sm:text-5xl">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm font-medium text-[#64748B]">
                          {project.subtitle}
                        </p>
                      </div>

                      <span className="font-mono text-xs text-[#94A3B8] lg:hidden">
                        {(index + 1).toString().padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-6 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#64748B]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B1220] transition group-hover:text-[#2563EB]">
                      View Project
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.7}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>

                  {/* Visual */}
                  <div className="relative min-h-[260px] overflow-hidden bg-[#0B1220]">
                    {projectImages[project.slug] && (
                      <img
                        src={projectImages[project.slug]}
                        alt={`${project.title} project`}
                        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-[#0B1220]/20 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/40 via-transparent to-transparent" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">
                          Project
                        </p>

                        <p className="mt-2 text-7xl font-bold tracking-[-0.06em] text-white drop-shadow-lg">
                          {(index + 1).toString().padStart(2, "0")}
                        </p>

                        <div className="mx-auto mt-5 h-px w-10 bg-[#2563EB]" />

                        <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-white/80">
                          {project.year}
                        </p>
                      </div>
                    </div>

                    <div className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB]">
                      <ArrowUpRight size={18} strokeWidth={1.7} />
                    </div>
                  </div>

                </div>
              </article>
            </Link>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-[#CBD5E1] pt-7 sm:flex-row sm:items-center">

          <p className="max-w-xl text-sm leading-6 text-[#64748B]">
            More projects, experiments, and case studies will be added as
            I continue building.
          </p>

          <Link
            href="/projects"
            className="group flex items-center gap-3 text-sm font-semibold text-[#0B1220] transition hover:text-[#2563EB]"
          >
            View All Projects

            <ArrowUpRight
              size={17}
              strokeWidth={1.7}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </div>
    </section>
  );
}