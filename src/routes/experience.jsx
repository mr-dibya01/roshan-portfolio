import { createFileRoute } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import { Section } from "@/components/section";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Roshan Kumar" },
      {
        name: "description",
        content: "Professional experience including Data Science Intern at Teachnook.",
      },
      { property: "og:title", content: "Experience — Roshan Kumar" },
      { property: "og:description", content: "Internship and engineering experience." },
    ],
  }),
  component: ExperiencePage,
});

const experiences = [
  {
    role: "Data Science Intern",
    company: "Teachnook",
    period: "2024 — Present",
    bullets: [
      "Performed data preprocessing on diverse real-world datasets",
      "Conducted Exploratory Data Analysis (EDA) to surface trends and outliers",
      "Built and evaluated Machine Learning models using Python (scikit-learn)",
      "Documented findings and presented insights to mentors",
    ],
  },
];

function ExperiencePage() {
  return (
    <Section
      eyebrow="Experience"
      title={<>Where I've <span className="text-gradient-primary">applied the craft.</span></>}
      description="Practical exposure to real datasets, modern tooling, and shipping ML workflows."
    >
      <div className="relative space-y-8 border-l border-border pl-8">
        {experiences.map((exp) => (
          <div key={exp.company} className="relative">
            <span className="absolute -left-[2.6rem] top-1 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
              <Briefcase className="h-4 w-4" />
            </span>
            <div className="glass-card glass-card-hover p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {exp.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-gradient-primary">{exp.company}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
