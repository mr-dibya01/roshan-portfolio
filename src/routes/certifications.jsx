import { createFileRoute } from "@tanstack/react-router";
import { Award, BadgeCheck } from "lucide-react";
import { Section } from "@/components/section";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "Certifications — Roshan Kumar" },
      {
        name: "description",
        content:
          "Certifications from Google, Infosys, Forage, AnitaB.org, Unstop and more.",
      },
      { property: "og:title", content: "Certifications — Roshan Kumar" },
      { property: "og:description", content: "Industry certifications and credentials." },
    ],
  }),
  component: CertificationsPage,
});

const certs = [
  { title: "Introduction to Generative AI", org: "Google", year: "2024" },
  { title: "Gen AI: Unlock Foundational Concepts", org: "Google", year: "2024" },
  { title: "Tata Cybersecurity Analyst Simulation", org: "Forage", year: "2024" },
  { title: "Deloitte Data Analytics Simulation", org: "Forage", year: "2024" },
  { title: "GHCI Hackathon Participation", org: "AnitaB.org", year: "2023" },
  { title: "Infosys Springboard — Ace", org: "Infosys", year: "2024" },
  { title: "Infosys Springboard — Duelist", org: "Infosys", year: "2024" },
  { title: "Coding Competitions & Certificates", org: "Unstop", year: "2023–24" },
];

function CertificationsPage() {
  return (
    <Section
      eyebrow="Certifications"
      title={<>Always <span className="text-gradient-primary">leveling up.</span></>}
      description="A growing collection of credentials across AI, data, security and software engineering."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => (
          <div key={c.title} className="glass-card glass-card-hover p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                <Award className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {c.year}
              </span>
            </div>
            <h3 className="mt-4 text-sm font-semibold leading-snug text-foreground">
              {c.title}
            </h3>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-secondary">
              <BadgeCheck className="h-3.5 w-3.5" />
              {c.org}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
