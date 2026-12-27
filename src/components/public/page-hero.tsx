
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { AnimatedButton } from "@/components/ui/animated-button";

type Props = {
    eyebrow: string;
    title: string;
    highlight?: string;
    description: string;
    image: string;
    imageAlt: string;
    ctaLabel?: string;
    ctaHref?: string;
};

export function PageHero({
    eyebrow,
    title,
    highlight,
    description,
    image,
    imageAlt,
    ctaLabel = "Book a test",
    ctaHref = "/book-test",
}: Props) {
    return (
        <section className="relative flex min-h-[570px] items-end overflow-hidden bg-[#071b2b] pb-16 pt-44 sm:min-h-[650px] sm:pb-20">
            <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#041824]/95 via-[#041824]/75 to-[#041824]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b2b]/70 via-transparent to-transparent" />

            <div className="grid-glow absolute inset-0 opacity-40" />

            <div className="container-wide relative z-10">
                <AnimatedReveal>
                    <span className="eyebrow">{eyebrow}</span>

                    <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-.065em] text-white sm:text-6xl lg:text-7xl">
                        {title}{" "}
                        {highlight && (
                            <span className="text-[#43d9d0]">{highlight}</span>
                        )}
                    </h1>

                    <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                        {description}
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-5">
                        <AnimatedButton href={ctaHref}>
                            {ctaLabel}
                        </AnimatedButton>

                        <a
                            href="#page-content"
                            className="group flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-[#43d9d0]"
                        >
                            Explore page
                            <ArrowDownRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
                            />
                        </a>
                    </div>
                </AnimatedReveal>
            </div>
        </section>
    );
}
