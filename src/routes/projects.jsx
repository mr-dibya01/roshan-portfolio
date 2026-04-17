import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Section } from "@/components/section";
import { GithubIcon } from "@/components/footer";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Roshan Kumar" },
      {
        name: "description",
        content:
          "Selected projects spanning full stack web apps, AI tools, and data science experiments.",
      },
      { property: "og:title", content: "Projects — Roshan Kumar" },
      { property: "og:description", content: "Full stack, AI, and data science projects." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  {
    title: "AI Resume Analyzer",
    description:
      "Upload a resume and get instant AI-powered feedback, ATS scoring, and tailored job suggestions powered by GPT.",
    tech: ["React", "Node.js", "OpenAI", "Tailwind"],
    demo: "#",
    github: "#",
  },
  {
    title: "DataPulse — Analytics Dashboard",
    description:
      "Real-time analytics dashboard with custom data pipelines, EDA visualizations and exportable reports.",
    tech: ["Python", "Pandas", "React", "MongoDB"],
    demo: "#",
    github: "#",
  },
  {
    title: "TaskForge — Smart Todo App",
    description:
      "Productivity app with natural-language task entry, AI prioritization and offline-first sync.",
    tech: ["React", "Node.js", "MongoDB", "OpenAI"],
    demo: "#",
    github: "#",
  },
  {
    title: "VisionML Playground",
    description:
      "Interactive playground to train and test ML models in-browser, with downloadable notebooks.",
    tech: ["Python", "TensorFlow", "FastAPI", "React"],
    demo: "#",
    github: "#",
  },
];

function ProjectsPage() {
  return (
    <Section
      eyebrow="Projects"
      title={<>Things I've <span className="text-gradient-primary">shipped.</span></>}
      description="A selection of work that mixes thoughtful UX with real engineering depth."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            className="group relative overflow-hidden"
          >
            <div className="absolute -inset-1 rounded-3xl bg-gradient-primary opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30" />
            <div className="glass-card glass-card-hover relative flex h-full flex-col p-7">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-foreground">{p.title}</h3>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-primary text-xs font-bold text-primary-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/30 px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
