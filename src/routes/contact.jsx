import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { Section } from "@/components/section";
import { GithubIcon, LinkedinIcon } from "@/components/footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Roshan Kumar" },
      {
        name: "description",
        content: "Get in touch with Roshan Kumar for collaborations, opportunities or a quick chat.",
      },
      { property: "og:title", content: "Contact — Roshan Kumar" },
      { property: "og:description", content: "Let's build something together." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function onSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <Section
      eyebrow="Contact"
      title={<>Let's <span className="text-gradient-primary">build something.</span></>}
      description="Have an idea, a role, or just want to say hi? My inbox is open."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <a
            href="mailto:rk6370464624@gmail.com"
            className="glass-card glass-card-hover flex items-center gap-4 p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs tracking-wider text-muted-foreground">Email</p>
              <p className="text-sm font-medium text-foreground">rk6370464624@gmail.com</p>
            </div>
          </a>
          <a
            href="https://linkedin.com/in/roshan-kumar-367b5b242/"
            target="_blank"
            rel="noreferrer"
            className="glass-card glass-card-hover flex items-center gap-4 p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
              <LinkedinIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs tracking-wider text-muted-foreground">Linkdin</p>
              <p className="text-sm font-medium text-foreground">/in/roshan-kumar-367b5b242/</p>
            </div>
          </a>
          <a
            href="https://github.com/roshankumar1113"
            target="_blank"
            rel="noreferrer"
            className="glass-card glass-card-hover flex items-center gap-4 p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
              <GithubIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs tracking-wider text-muted-foreground">GitHub</p>
              <p className="text-sm font-medium text-foreground">@roshankumar</p>
            </div>
          </a>
          <div className="glass-card flex items-center gap-4 p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Location</p>
              <p className="text-sm font-medium text-foreground">India · Open to remote</p>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass-card p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
              placeholder="Your name"
              maxLength={100}
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              placeholder="you@email.com"
              maxLength={255}
            />
          </div>
          <div className="mt-4">
            <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Message
            </label>
            <textarea
              required
              rows={6}
              maxLength={1000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project…"
              className="mt-2 w-full resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <button
            type="submit"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
          >
            <Send className="h-4 w-4" />
            Send message
          </button>
          {sent && (
            <p className="mt-4 text-sm text-secondary">Thanks! I'll be in touch soon.</p>
          )}
        </form>
      </div>
    </Section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength,
}) {
  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        required
        type={type}
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}
