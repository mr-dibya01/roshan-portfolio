import { motion } from "framer-motion";

/**
 * @param {Object} props
 * @param {string} [props.eyebrow]
 * @param {React.ReactNode} props.title
 * @param {React.ReactNode} [props.description]
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 */
export function Section({
  eyebrow,
  title,
  description,
  children,
  className = "",
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`section-padding mx-auto max-w-6xl ${className}`}
    >
      <div className="mb-12 max-w-2xl">
        {eyebrow && (
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-primary" />
            {eyebrow}
          </span>
        )}
        <h1 className="text-4xl font-bold tracking-tight text-gradient sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {children}
    </motion.section>
  );
}
