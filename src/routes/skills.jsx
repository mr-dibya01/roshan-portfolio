import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Section } from "@/components/section";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Roshan Kumar" },
      {
        name: "description",
        content:
          "Skills: Python, JavaScript, React, Node.js, MongoDB, Data Analysis, ML, REST APIs and Git.",
      },
      { property: "og:title", content: "Skills — Roshan Kumar" },
      { property: "og:description", content: "Core stack and capabilities." },
    ],
  }),
  component: SkillsPage,
});

const skills = [
  { name: "Python", level: 90, category: "Language" },
  { name: "JavaScript", level: 88, category: "Language" },
  { name: "React", level: 90, category: "Frontend" },
  { name: "Node.js", level: 82, category: "Backend" },
  { name: "MongoDB", level: 78, category: "Database" },
  { name: "Data Analysis", level: 85, category: "Data" },
  { name: "Machine Learning", level: 72, category: "AI" },
  { name: "REST APIs", level: 88, category: "Backend" },
  { name: "Git & GitHub", level: 90, category: "Tooling" },
];

function SkillsPage() {
  return (
    <Section
      eyebrow="Skills"
      title={<>The toolkit I <span className="text-gradient-primary">build with.</span></>}
      description="A balanced mix of frontend craft, backend engineering, and data/AI fluency."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass-card glass-card-hover p-6"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold text-foreground">{skill.name}</h3>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {skill.category}
              </span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: "easeOut", delay: 0.1 + i * 0.05 }}
                className="h-full rounded-full bg-gradient-primary"
              />
            </div>
            <p className="mt-2 text-right text-xs font-medium text-muted-foreground">
              {skill.level}%
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
