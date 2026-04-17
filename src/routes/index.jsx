import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import mainPic from "@/assets/Roshan_Orange_Bg_Pic.png";
import { GithubIcon } from "@/components/footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Roshan Kumar — Full Stack & AI Developer" },
      {
        name: "description",
        content:
          "Roshan Kumar — Full Stack Developer specializing in React, Node.js, Python, AI and Data Science. Building scalable web apps and intelligent solutions.",
      },
      { property: "og:title", content: "Roshan Kumar — Full Stack & AI Developer" },
      {
        property: "og:description",
        content: "Building scalable web apps and intelligent data-driven solutions.",
      },
    ],
  }),
  component: HomePage,
});

const stats = [
  { value: "20+", label: "Projects shipped" },
  { value: "10+", label: "Certifications" },
  { value: "3+", label: "Years coding" },
];

const topSkills = [
  { name: "React", icon: Code2 },
  { name: "Node.js", icon: Layers },
  { name: "Python", icon: Code2 },
  { name: "MongoDB", icon: Database },
  { name: "Machine Learning", icon: Brain },
  { name: "OpenAI / LLMs", icon: Cpu },
  { name: "REST APIs", icon: Zap },
  { name: "Git & GitHub", icon: GitBranch },
];

const featuredProjects = [
  {
    title: "AI Resume Analyzer",
    description: "Instant AI-powered resume feedback with ATS scoring and tailored job suggestions.",
    tech: ["React", "Node.js", "OpenAI"],
    accent: "from-primary to-secondary",
  },
  {
    title: "DataPulse — Analytics",
    description: "Real-time analytics dashboard with custom pipelines and exportable reports.",
    tech: ["Python", "Pandas", "React"],
    accent: "from-secondary to-primary",
  },
  {
    title: "TaskForge — Smart Todo",
    description: "Productivity app with NLP task entry, AI prioritization, and offline-first sync.",
    tech: ["React", "MongoDB", "OpenAI"],
    accent: "from-primary via-secondary to-primary",
  },
];

const previewCerts = [
  { title: "Introduction to Generative AI", org: "Google" },
  { title: "Gen AI: Foundational Concepts", org: "Google" },
  { title: "Tata Cybersecurity Simulation", org: "Forage" },
  { title: "Deloitte Data Analytics", org: "Forage" },
  { title: "Infosys Springboard — Ace", org: "Infosys" },
  { title: "GHCI Hackathon Participation", org: "AnitaB.org" },
];

const previewAchievements = [
  {
    icon: Database,
    title: "Introduction to NoSQL Databases",
    description:
      "NoSQL fundamentals, scalability patterns, and real-world architecture applications.",
    tag: "Database",
  },
  {
    icon: Cpu,
    title: "GPT-3 for Developers",
    description: "Generative AI, NLP foundations, and integrating LLMs into real-world apps.",
    tag: "AI",
  },
  {
    icon: Brain,
    title: "Deep Learning for Developers",
    description: "Neural networks, deep learning architectures, and hands-on model building.",
    tag: "Machine Learning",
  },
];

function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-primary" />
          {eyebrow}
        </span>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="section-padding mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-secondary" />
              Available for opportunities
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Hi, I'm <span className="text-gradient-primary">Roshan Kumar</span>
            </h1>

            <p className="mt-5 text-xl font-medium text-foreground/90 sm:text-2xl">
              Full Stack Developer
              <span className="text-muted-foreground"> · React · Node.js · Python</span>
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "AI & Automation Builder",
                "Open Source Contributor",
                "Intern @ Teachnook",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-muted/30 px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Building scalable web apps and intelligent data-driven solutions —
              blending elegant interfaces with the power of modern AI.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="/Roshan_Kumar_Final_Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-5 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-muted"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:text-secondary"
              >
                Contact →
              </Link>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-2xl font-bold text-gradient-primary">{s.value}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-primary opacity-30 blur-3xl animate-glow" />
            <div className="glass-card relative overflow-hidden rounded-3xl p-2">
              <img
                src={mainPic}
                alt="Portrait of Roshan Kumar"
                width={768}
                height={768}
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
            <div className="glass absolute -bottom-4 -left-4 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium shadow-card">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to collaborations
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS PREVIEW */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="section-padding mx-auto max-w-6xl"
      >
        <SectionHeader
          eyebrow="Tech Stack"
          title={<>Tech Stack I <span className="text-gradient-primary">Work With</span></>}
          description="A focused toolkit spanning frontend, backend, data, and AI."
          action={
            <Link
              to="/skills"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              View All Skills <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {topSkills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative"
              >
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary to-secondary opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-60" />
                <div className="glass-card relative flex flex-col items-center gap-3 rounded-2xl p-5 text-center transition-all group-hover:shadow-glow">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">{skill.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* FEATURED PROJECTS */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="section-padding mx-auto max-w-6xl"
      >
        <SectionHeader
          eyebrow="Featured Work"
          title={<>Featured <span className="text-gradient-primary">Projects</span></>}
          description="A handful of projects I'm most proud of — built end-to-end."
          action={
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              View All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative"
            >
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary via-secondary to-primary opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-60" />
              <div className="glass-card relative flex h-full flex-col overflow-hidden rounded-3xl">
                <div className={`relative h-36 bg-gradient-to-br ${p.accent}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25),transparent_60%)]" />
                  <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-background/30 text-primary-foreground backdrop-blur">
                    <Sparkles className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* EXPERIENCE HIGHLIGHT */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="section-padding mx-auto max-w-6xl"
      >
        <SectionHeader
          eyebrow="Experience"
          title={<><span className="text-gradient-primary">Experience</span></>}
          description="Where I've put theory into practice."
          action={
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              View Full Experience <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="group relative">
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary via-secondary to-primary opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-50" />
          <div className="glass-card relative rounded-3xl p-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                  <Briefcase className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Data Science Intern</h3>
                  <p className="mt-1 text-sm font-medium text-gradient-primary">Teachnook</p>
                </div>
              </div>
              <span className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                2024 — Present
              </span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {[
                "Performed data preprocessing on diverse real-world datasets",
                "Conducted EDA to surface trends, outliers, and feature insights",
                "Built and evaluated ML models using Python (scikit-learn)",
              ].map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.section>

      {/* CERTIFICATIONS PREVIEW */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="section-padding mx-auto max-w-6xl"
      >
        <SectionHeader
          eyebrow="Credentials"
          title={<>Certifications & <span className="text-gradient-primary">Learning</span></>}
          description="A growing collection of credentials across AI, data and software."
          action={
            <Link
              to="/certifications"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              View All Certifications <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previewCerts.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                <Award className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{c.title}</p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-secondary">
                  <BadgeCheck className="h-3 w-3" />
                  {c.org}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ACHIEVEMENTS PREVIEW */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="section-padding mx-auto max-w-6xl"
      >
        <SectionHeader
          eyebrow="Learning Journey"
          title={<>Learning <span className="text-gradient-primary">Journey</span></>}
          description="A glimpse into the courses and concepts I've explored."
          action={
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              View All Achievements <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {previewAchievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group relative"
              >
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary via-secondary to-primary opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-60" />
                <div className="glass-card relative flex h-full flex-col rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-3">
                    <motion.span
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.span>
                    <span className="rounded-full border border-secondary/30 bg-secondary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-secondary">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* GITHUB / BUILDING IN PUBLIC */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="section-padding mx-auto max-w-6xl"
      >
        <div className="relative overflow-hidden rounded-3xl">
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/30 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-secondary/30 blur-[120px]" />
          <div className="glass-card relative grid gap-8 rounded-3xl p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <GithubIcon className="h-3.5 w-3.5" />
                Building in Public
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                I build, learn, and <span className="text-gradient-primary">share consistently.</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                Every commit is a step forward. Follow my open-source journey, side-projects, and
                experiments — all public on GitHub.
              </p>
              <a
                href="https://github.com/roshankumar"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
              >
                <GithubIcon className="h-4 w-4" />
                Visit GitHub
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Repos", value: "30+" },
                { label: "Commits", value: "500+" },
                { label: "Stars", value: "40+" },
                { label: "Streak", value: "Daily" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-muted/20 p-4 text-center backdrop-blur"
                >
                  <p className="text-2xl font-bold text-gradient-primary">{s.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* FINAL CTA */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="section-padding mx-auto max-w-6xl"
      >
        <div className="relative overflow-hidden rounded-[2rem]">
          <div className="absolute inset-0 bg-gradient-primary opacity-90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.18),transparent_50%)]" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/20 blur-[120px]" />

          <div className="relative px-6 py-16 text-center sm:px-12 sm:py-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary-foreground backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Let's collaborate
            </span>
            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
              Let's build something amazing together.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80">
              Have an idea, a role, or a project in mind? I'd love to hear about it.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-card transition-transform hover:scale-105"
              >
                Contact Me
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-white/20"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
