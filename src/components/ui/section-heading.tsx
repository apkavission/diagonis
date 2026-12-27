import { AnimatedReveal } from "@/components/ui/animated-reveal";

type Props = { eyebrow: string; title: string; description?: string; centered?: boolean };

export function SectionHeading({ eyebrow, title, description, centered = false }: Props) {
  return (
    <AnimatedReveal className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className={centered ? "eyebrow justify-center" : "eyebrow"}>{eyebrow}</span>
      <h2 className="mt-5 text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-[var(--foreground)] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-8 text-[var(--muted)]">{description}</p>}
    </AnimatedReveal>
  );
}