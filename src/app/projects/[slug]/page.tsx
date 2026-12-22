import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Layers,
} from "lucide-react";

import projects from "@/data/projects";

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  const projectImages: Record<string, string> = {
    mako: "/images/projects/dashboardmako.jpg",
    "abss-accounting-training": "/images/projects/ABSS.jpeg",
    "nyireng-ngezuee": "/images/projects/NGEZUEE.jpeg",
  };

  return (
    <main className="min-h-screen bg-[#F5F6F8] text-[#0B1220]">

      {/* Header */}
      <section className="border-b border-[#CBD5E1] px-6 py-10 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#64748B] transition hover:text-[#2563EB]"
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.8}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Projects
          </Link>

        </div>
      </section>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-20 lg:px-10 lg:py-28">

        {/* Background Project Image */}
        {projectImages[project.slug] && (
          <div className="pointer-events-none absolute inset-y-0 right-0 block w-full opacity-25 lg:w-[65%] lg:opacity-100">

            <img
              src={projectImages[project.slug]}
              alt={`${project.title} project preview`}
              className="h-full w-full object-cover object-center"
            />

            {/* Gradient: image fades toward the left */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F5F6F8] via-[#F5F6F8]/80 to-transparent" />

            {/* Slight blue overlay */}
            <div className="absolute inset-0 bg-[#2563EB]/10" />

          </div>
        )}

        {/* Background Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage: `
              linear-gradient(#0B1220 1px, transparent 1px),
              linear-gradient(90deg, #0B1220 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">

            {/* Project Info */}
            <div>

              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#2563EB]" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
                  {project.category}
                </p>
              </div>

              <p className="mt-8 font-mono text-sm text-[#94A3B8]">
                PROJECT / {project.number}
              </p>

              <h1 className="mt-4 text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-[#0B1220] sm:text-6xl lg:text-7xl">
                {project.title}
              </h1>

              <p className="mt-4 text-lg font-medium text-[#2563EB]">
                {project.subtitle}
              </p>

              <p className="mt-8 max-w-2xl text-base leading-8 text-[#64748B] sm:text-lg">
                {project.description}
              </p>

            </div>

            {/* Project Meta */}
            <div className="border border-[#CBD5E1] bg-white p-7">

              <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-5">
                <Calendar
                  size={18}
                  strokeWidth={1.7}
                  className="text-[#2563EB]"
                />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                    Year
                  </p>

                  <p className="mt-1 font-semibold">
                    {project.year}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-5">
                <Layers
                  size={18}
                  strokeWidth={1.7}
                  className="text-[#2563EB]"
                />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                    Project Type
                  </p>

                  <p className="mt-1 font-semibold">
                    {project.type}
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Project Content */}
      <section className="border-t border-[#CBD5E1] bg-white px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">

            {/* Sidebar */}
            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
                Project Overview
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight">
                Built through ideas, process, and execution.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-[#64748B]">
              A closer look at the background, challenges, and process behind
              this project.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#E2E8F0] pt-6">

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                  Project
                </p>

                <p className="mt-2 text-sm font-semibold text-[#0B1220]">
                  {project.title}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                  Category
                </p>

                <p className="mt-2 text-sm font-semibold text-[#0B1220]">
                  {project.category}
                </p>
              </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                    Year
                  </p>

                  <p className="mt-2 text-sm font-semibold text-[#0B1220]">
                    {project.year}
                  </p>
                </div>

              </div>

            </div>

            {/* Content */}
            <div>

              <div className="border-b border-[#E2E8F0] pb-10">

                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                  Technologies & Skills
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 font-mono text-xs text-[#475569]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

              </div>

              <div className="py-10">

               {/* Project Details */}
                <div className="space-y-12 py-10">

                {/* Overview */}
                {project.overview && (
                    <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                        Overview
                    </p>

                    <p className="mt-5 max-w-3xl text-base leading-8 text-[#64748B]">
                        {project.overview}
                    </p>
                    </div>
                )}

                {/* Challenge */}
                {project.challenge && (
                    <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                        The Challenge
                    </p>

                    <p className="mt-5 max-w-3xl text-base leading-8 text-[#64748B]">
                        {project.challenge}
                    </p>
                    </div>
                )}

                {/* Solution */}
                {project.solution && (
                    <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                        The Solution
                    </p>

                    <p className="mt-5 max-w-3xl text-base leading-8 text-[#64748B]">
                        {project.solution}
                    </p>
                    </div>
                )}

                {/* Features */}
                {project.features && (
                    <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                        Key Features
                    </p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {project.features.map((feature, index) => (
                        <div
                            key={feature}
                            className="flex items-center gap-4 border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                        >
                            <span className="font-mono text-xs text-[#2563EB]">
                            0{index + 1}
                            </span>

                            <span className="text-sm font-medium text-[#475569]">
                            {feature}
                            </span>
                        </div>
                        ))}
                    </div>
                    </div>
                )}

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="border-t border-[#CBD5E1] bg-[#F5F6F8] px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <Link
            href="/projects"
            className="text-sm font-semibold text-[#0B1220] transition hover:text-[#2563EB]"
          >
            ← View All Projects
          </Link>

          <Link
            href="/#contact"
            className="group flex items-center gap-2 text-sm font-semibold text-[#2563EB]"
          >
            Let&apos;s Connect

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </div>
      </section>

    </main>
  );
}