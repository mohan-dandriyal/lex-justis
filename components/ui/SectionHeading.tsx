import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2";
}

export default function SectionHeading({ eyebrow, title, highlight, description, align = "left", tone = "dark", className = "", as = "h2" }: SectionHeadingProps) {
  const Heading = as;
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <Heading className={`mt-4 text-4xl sm:text-5xl lg:text-6xl ${tone === "light" ? "text-white" : "text-wine"}`}>
          {title} {highlight && <span className="text-highlight">{highlight}</span>}
        </Heading>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`mt-3 text-base leading-relaxed sm:text-lg ${tone === "light" ? "text-white/70" : "text-muted"}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
