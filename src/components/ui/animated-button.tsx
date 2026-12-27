"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function AnimatedButton({ href, children, variant = "primary", className = "" }: Props) {
  const reduceMotion = useReducedMotion();
  const primary = variant === "primary";
  return (
    <motion.div whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={{ scale: 0.97 }}>
      <Link
        href={href}
        className={[
          "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-sm font-bold transition-all duration-300",
          primary
            ? "cta-glow bg-[#00b8a9] text-[#041d2b] hover:bg-[#43d9d0]"
            : "border border-[var(--border)] bg-[var(--surface)]/70 text-[var(--foreground)] hover:border-[var(--aqua)]",
          className
        ].join(" ")}
      >
        <span>{children}</span>
        <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </Link>
    </motion.div>
  );
}