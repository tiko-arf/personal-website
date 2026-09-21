import {
  ArrowUpRight,
  Mail,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

const contacts = [
  {
    label: "Email",
    value: "tikoarfai@gmail.com",
    href: "mailto:tikoarfai@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/tiko-arf",
    href: "https://github.com/tiko-arf",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/Tiko Arfa'i",
    href: "https://linkedin.com/in/tiko-arfai-610903438/",
    icon: BriefcaseBusiness,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[#CBD5E1] bg-[#0B1220] px-6 py-28 text-white lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.5fr_1fr]">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#60A5FA]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#60A5FA]">
                Contact
              </p>
            </div>

            <p className="mt-4 font-mono text-xs text-[#64748B]">
              05 / 05
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              Let&apos;s build something
              <br />
              <span className="text-[#60A5FA]">
                useful.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#94A3B8]">
              Whether it&apos;s a project, collaboration, internship
              opportunity, or simply a conversation about technology and
              business systems, feel free to reach out.
            </p>
          </div>

        </div>

        {/* Contact Links */}
        <div className="mt-20 border-y border-[#1E293B]">

          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.label === "Email" ? undefined : "_blank"}
                rel={
                  contact.label === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
                className="group flex items-center justify-between gap-6 border-b border-[#1E293B] py-7 last:border-b-0"
              >

                <div className="flex items-center gap-5">

                  <div className="flex h-11 w-11 items-center justify-center border border-[#334155] text-[#60A5FA] transition group-hover:border-[#60A5FA] group-hover:bg-[#60A5FA] group-hover:text-[#0B1220]">
                    <Icon
                      size={18}
                      strokeWidth={1.7}
                    />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                      {contact.label}
                    </p>

                    <p className="mt-1 text-sm font-medium text-[#E2E8F0] sm:text-base">
                      {contact.value}
                    </p>
                  </div>

                </div>

                <ArrowUpRight
                  size={20}
                  strokeWidth={1.6}
                  className="text-[#64748B] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#60A5FA]"
                />

              </a>
            );
          })}

        </div>

        {/* Closing */}
        <div className="mt-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
              Available for
            </p>

            <p className="mt-3 text-lg font-semibold text-[#E2E8F0]">
              Internship · Collaboration · Projects
            </p>
          </div>

          <p className="max-w-sm text-sm leading-6 text-[#64748B] sm:text-right">
            Based in Indonesia, interested in accounting, information
            systems, and practical technology.
          </p>

        </div>

      </div>
    </section>
  );
}