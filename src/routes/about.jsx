import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/section";
import { Brain, Code2, Rocket, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Roshan Kumar" },
      {
        name: "description",
        content:
          "Learn about Roshan Kumar — a developer passionate about full stack engineering, AI, and turning data into delightful products.",
      },
      { property: "og:title", content: "About — Roshan Kumar" },
      {
        property: "og:description",
        content: "Developer focused on full stack engineering, AI, and data science.",
      },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    icon: Code2,
    title: "Engineering Mindset",
    body: "Clean architectures, type-safe code, and pragmatic trade-offs. I treat every codebase as something a teammate will read tomorrow.",
  },
  {
    icon: Brain,
    title: "AI-First Builder",
    body: "From LLM prompts to ML pipelines, I prototype quickly and ship features that put intelligence in the hands of users.",
  },
  {
    icon: Rocket,
    title: "Bias for Shipping",
    body: "Done > perfect. I iterate fast, measure what matters, and improve relentlessly post-launch.",
  },
  {
    icon: Users,
    title: "Open Source DNA",
    body: "Contributor and learner — I believe great software is built in the open, with empathy for the next maintainer.",
  },
];

function AboutPage() {
  return (
    <Section
      eyebrow="About"
      title={<>Engineer, learner, <span className="text-gradient-primary">AI tinkerer.</span></>}
      description="I'm Roshan — a Full Stack Developer who loves building products at the intersection of beautiful interfaces and intelligent systems."
    >
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="glass-card glass-card-hover p-8 leading-relaxed text-muted-foreground">
          <p>
            I'm currently a <span className="text-foreground">Data Science Intern at Teachnook</span>,
            where I work on data preprocessing, exploratory analysis, and machine
            learning pipelines using Python.
          </p>
          <p className="mt-4">
            On the engineering side, I build full stack applications with{" "}
            <span className="text-foreground">React, Node.js and MongoDB</span>,
            focusing on developer experience, performance, and accessibility. I'm
            comfortable taking an idea from whiteboard to production — designing
            APIs, modeling data, and crafting interfaces that feel effortless.
          </p>
          <p className="mt-4">
            Outside of work, I contribute to open source, write about what I learn,
            and explore the latest in generative AI. I've completed certifications
            from <span className="text-foreground">Google, Infosys, Forage</span>{" "}
            and more — and I'm always hunting for the next thing to learn.
          </p>
          <p className="mt-4 text-foreground">
            My goal: build software that's both technically sharp and genuinely useful.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {pillars.map(({ icon: Icon, title, body }) => (
            <div key={title} className="glass-card glass-card-hover p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
