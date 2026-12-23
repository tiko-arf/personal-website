import {
  ArrowDownRight,
  GraduationCap,
  MapPin,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-[#F5F6F8]"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: `
            linear-gradient(#0B1220 1px, transparent 1px),
            linear-gradient(90deg, #0B1220 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      {/* Blue Glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#2563EB]/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col justify-center px-6 py-16 lg:px-10 lg:py-20">

        {/* Technical Label */}
        <div className="mb-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#64748B]">
          <span className="h-px w-8 bg-[#2563EB]" />
          Accounting × Systems
        </div>

        {/* Main Hero */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">

          {/* ===================================================== */}
          {/* LEFT CONTENT */}
          {/* ===================================================== */}

          <div className="relative z-20">

            {/* Name */}
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              Muhamad Tiko Arfa&apos;i
            </p>

            {/* Heading */}
            <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-[#0B1220] sm:text-6xl lg:text-7xl xl:text-8xl">
              I build digital
              <br />
              <span className="text-[#2563EB]">systems</span> for
              <br />
              business.
            </h1>

            {/* Description */}
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#475569] sm:text-xl">
              Accounting knowledge, technology mindset, and a focus on
              building practical digital solutions for real business
              processes.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              {/* View Projects */}
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 bg-[#0B1220] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#2563EB]"
              >
                View Projects

                <ArrowDownRight
                  size={17}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </a>

              {/* Download CV */}
              <a
                href="/cv/CV_Muhamad_Tiko_Arfai.pdf"
                className="inline-flex items-center border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1220] transition duration-300 hover:border-[#0B1220]"
              >
                Download CV
              </a>

            </div>
          </div>

          {/* ===================================================== */}
          {/* RIGHT PROFILE VISUAL */}
          {/* ===================================================== */}

          <div className="relative flex w-full min-w-0 min-h-[520px] items-center justify-center lg:min-h-[600px] lg:justify-end">

            {/* Blue Glow */}
            <div className="absolute right-0 top-16 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl sm:h-96 sm:w-96" />

            {/* Main Portrait Frame */}
            <div className="relative z-10 mx-auto box-border h-[500px] w-[calc(100vw-48px)] max-w-[340px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:h-[550px] sm:w-[380px] sm:max-w-none">

              {/* Soft Grid Inside Frame */}
              <div
                className="pointer-events-none absolute inset-0 z-0 opacity-[0.08]"
                style={{
                  backgroundImage: `
                    linear-gradient(#0B1220 1px, transparent 1px),
                    linear-gradient(90deg, #0B1220 1px, transparent 1px)
                  `,
                  backgroundSize: "40px 40px",
                }}
              />

              {/* ============================================== */}
              {/* GLASS BUBBLES */}
              {/* ============================================== */}

              {/* Large Bubble - Left */}
              <div className="absolute -left-10 top-24 z-20 h-28 w-28 rounded-full border border-white/80 bg-white/30 shadow-[inset_0_0_30px_rgba(255,255,255,0.8),0_10px_30px_rgba(37,99,235,0.08)] backdrop-blur-md" />

              {/* Small Bubble - Top Right */}
              <div className="absolute -right-6 top-28 z-20 h-20 w-20 rounded-full border border-white/80 bg-[#2563EB]/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.9)] backdrop-blur-md" />

              {/* Large Bubble - Bottom Right */}
              <div className="absolute -right-12 bottom-24 z-20 h-32 w-32 rounded-full border border-white/80 bg-white/30 shadow-[inset_0_0_30px_rgba(255,255,255,0.8),0_10px_30px_rgba(37,99,235,0.08)] backdrop-blur-md" />

              {/* Small Bubble - Bottom Left */}
              <div className="absolute left-8 bottom-24 z-20 h-10 w-10 rounded-full border border-white/90 bg-[#2563EB]/10 shadow-[inset_0_0_15px_rgba(255,255,255,0.9)] backdrop-blur-md" />

              {/* ============================================== */}
              {/* TECHNICAL LABELS */}
              {/* ============================================== */}

              <span className="absolute left-5 top-5 z-30 font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                Profile / 01
              </span>

              <span className="absolute right-5 top-5 z-30 font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                2026
              </span>

              {/* ============================================== */}
              {/* PHOTO */}
              {/* ============================================== */}

              <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center">
                <img
                  src="/images/profile.jpg"
                  alt="Muhamad Tiko Arfa'i"
                  className="h-[500px] w-full max-w-full object-contain sm:h-[650px]"
                />
              </div>

              {/* ============================================== */}
              {/* BOTTOM DATA */}
              {/* ============================================== */}

              <div className="absolute bottom-5 left-5 right-5 z-30 flex items-center justify-between border-t border-[#CBD5E1] pt-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  Accounting
                </span>

                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  Systems
                </span>
              </div>

            </div>

            {/* ============================================== */}
            {/* FLOATING CURRENT FOCUS CARD */}
            {/* ============================================== */}

            <div className="absolute bottom-2 left-0 z-40 border border-white/80 bg-white/75 px-5 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:left-2">

              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                Current Focus
              </p>

              <p className="mt-1 text-sm font-semibold text-[#0B1220]">
                Digital Business Systems
              </p>

            </div>

            {/* Decorative Corner */}
            <div className="absolute bottom-12 right-0 z-30 h-3 w-3 border-b border-r border-[#2563EB]" />

            {/* Vertical Technical Text */}
            <div className="absolute right-1 top-1/2 hidden -translate-y-1/2 rotate-90 lg:block">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#94A3B8]">
                Accounting Information Systems
              </span>
            </div>

          </div>
        </div>

        {/* ===================================================== */}
        {/* BOTTOM INFORMATION */}
        {/* ===================================================== */}

        <div className="mt-14 flex flex-col gap-5 border-t border-[#CBD5E1] pt-6 text-sm text-[#64748B] sm:mt-16 sm:flex-row sm:items-center sm:justify-between">

          {/* Location */}
          <div className="flex items-center gap-2">
            <MapPin
              size={16}
              strokeWidth={1.8}
            />

            <span>Indonesia</span>
          </div>

          {/* Education */}
          <div className="flex items-center gap-2">
            <GraduationCap
              size={17}
              strokeWidth={1.8}
            />

            <span>
              Accounting Information Systems
            </span>
          </div>

          {/* Motto */}
          <span className="hidden text-xs uppercase tracking-[0.2em] text-[#94A3B8] md:block">
            Building • Learning • Improving
          </span>

        </div>

      </div>
    </section>
  );
}