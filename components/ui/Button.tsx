import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "wine" | "outline" | "outline-light" | "link" | "link-light";

const styles: Record<Variant, string> = {
  primary: "bg-gold text-white hover:bg-gold-dark px-7 py-4",
  wine: "bg-wine text-white hover:bg-wine-deep px-7 py-4",
  outline: "border border-wine/25 text-wine hover:border-wine hover:bg-wine hover:text-white px-7 py-4",
  "outline-light": "border border-white/30 text-white hover:bg-white hover:text-wine px-7 py-4",
  link: "text-wine hover:text-gold",
  "link-light": "text-white hover:text-gold-light",
};

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
}

/** Link styled as a button. External / tel / mailto links render a plain anchor. */
export default function Button({ href, children, variant = "primary", className = "", icon = true }: ButtonProps) {
  const cls = `group inline-flex items-center justify-center gap-3 text-sm font-semibold tracking-wide transition-all duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
    </>
  );
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
