import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import projects from "@/data/projects";

export default function ProjectsPage() {

const projectImages: Record<string, string> = {
  mako : "/images/projects/MAKO.png",
  "abss-accounting-training": "/images/projects/ABSS.jpeg",
  "nyireng-ngezuee" : "/images/projects/NGEZUEE.jpeg"
};

  return (
    <main className="min-h-screen bg-[#F5F6F8] text-[#0B1220]">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[#CBD5E1]">
        {/* Technical Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Blue Glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-10 lg:px-10 lg:pb-28">
          {/* Back */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#64748B] transition hover:text-[#2563EB]"
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.8}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Home
          </Link>

          {/* Heading */}
          <div className="mt-20 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#2563EB]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
                Selected Projects
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <p className="font-mono text-xs text-[#94A3B8]">
                PROJECTS / 2026
              </p>

              <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] sm:block">
                Accounting × Systems × Technology
              </p>
            </div>

            <h1 className="mt-8 text-5xl font-bold leading-[0.95] tracking-[-0.05em] text-[#0B1220] sm:text-6xl lg:text-8xl">
              Things I&apos;ve
              <br />
              <span className="text-[#2563EB]">built.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-7 text-[#64748B] sm:text-lg">
              A collection of academic, technical, and practical projects
              combining accounting knowledge, information systems, business
              processes, and technology.
            </p>
          </div>
        </div>
      </section>

      {/* Project List */}
      <section className="bg-[#F5F6F8] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-10 flex items-end justify-between border-b border-[#CBD5E1] pb-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                Project Archive
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1220]">
                Selected Work
              </h2>
            </div>

            <p className="hidden font-mono text-xs text-[#94A3B8] sm:block">
              {projects.length.toString().padStart(2, "0")} PROJECTS
            </p>
          </div>

          {/* Projects */}
          <div className="space-y-5">
            {projects.map((project) => (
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
                        {project.number}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-7 sm:p-9 lg:p-10">
                      {/* Category */}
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

                      {/* Title */}
                      <div className="mt-6 flex items-start justify-between gap-5">
                        <div>
                          <h2 className="text-4xl font-bold tracking-[-0.04em] text-[#0B1220] sm:text-5xl">
                            {project.title}
                          </h2>

                          <p className="mt-2 text-sm font-medium text-[#64748B]">
                            {project.subtitle}
                          </p>
                        </div>

                        <span className="font-mono text-xs text-[#94A3B8] lg:hidden">
                          {project.number}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-6 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
                        {project.description}
                      </p>

                      {/* Technologies */}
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

                      {/* View */}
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

                      {/* Project Image */}
                      {projectImages[project.slug] && (
                        <img
                          src={projectImages[project.slug]}
                          alt={`${project.title} project`}
                          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                      )}

                      {/* Dark Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-[#0B1220]/20 to-transparent" />

                      {/* Left Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/40 via-transparent to-transparent" />

                      {/* Project Number */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">

                          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">
                            Project
                          </p>

                          <p className="mt-2 text-7xl font-bold tracking-[-0.06em] text-white drop-shadow-lg">
                            {project.number}
                          </p>

                          <div className="mx-auto mt-5 h-px w-10 bg-[#2563EB]" />

                          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-white/80">
                            {project.year}
                          </p>

                        </div>
                      </div>

                      {/* Arrow */}
                      <div className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB]">
                        <ArrowUpRight size={18} strokeWidth={1.7} />
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Bottom */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#CBD5E1] pt-7 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-6 text-[#64748B]">
              More projects, experiments, and case studies will be added as I
              continue learning and building.
            </p>

            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
              Business × Accounting × Technology
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}