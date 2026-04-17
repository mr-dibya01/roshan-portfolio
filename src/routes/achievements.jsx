import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Brain, Cpu, Database } from "lucide-react";
import { Section } from "@/components/section";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Learning Journey & Achievements — Roshan Kumar" },
      {
        name: "description",
        content:
          "A showcase of continuous learning across AI, Data Science, NoSQL, Deep Learning and modern technologies.",
      },
      { property: "og:title", content: "Learning Journey & Achievements — Roshan Kumar" },
      {
        property: "og:description",
        content:
          "A showcase of continuous learning in AI, Data Science, and modern technologies.",
      },
    ],
  }),
  component: AchievementsPage,
});

const achievements = [
  {
    icon: Database,
    title: "Introduction to NoSQL Databases",
    description:
      "Learned NoSQL fundamentals, scalability patterns, and real-world applications across modern architectures.",
    tag: "Database",
  },
  {
    icon: Cpu,
    title: "GPT-3 for Developers",
    description:
      "Explored Generative AI, NLP foundations, and integration of LLMs into real-world applications.",
    tag: "AI",
  },
  {
    icon: Brain,
    title: "Deep Learning for Developers",
    description:
      "Studied neural networks, deep learning architectures, and built hands-on models end-to-end.",
    tag: "Machine Learning",
  },
  {
    icon: BookOpen,
    title: "Introduction to OpenAI GPT Models",
    description:
      "Gained understanding of LLMs, prompt engineering, embeddings, and practical AI solutions.",
    tag: "Generative AI",
  },
];

function AchievementsPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Ambient gradient blurs */}
      <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-secondary/25 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-primary/20 blur-[120px]" />

      <Section
        eyebrow="Learning Journey"
        title={
          <>
            Learning Journey &{" "}
            <span className="text-gradient-primary">Achievements.</span>
          </>
        }
        description="A showcase of my continuous learning in AI, Data Science, and modern technologies."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group relative"
              >
                {/* Gradient glow border on hover */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary via-secondary to-primary opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/60 via-secondary/60 to-primary/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="glass-card relative flex h-full flex-col rounded-3xl p-7 transition-all duration-500 group-hover:shadow-glow">
                  <div className="flex items-start justify-between gap-4">
                    <motion.span
                      animate={{ y: [0, -4, 0] }}
                      transition={{
                        duration: 4 + i * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.span>
                    <span className="rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-secondary">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-gradient-primary">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-medium text-muted-foreground/70 transition-colors group-hover:text-secondary">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
                    <span className="uppercase tracking-wider">Completed</span>
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
