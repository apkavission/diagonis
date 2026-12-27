
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { PublicLayout } from "@/components/layout/public-layout";
import { PageHero } from "@/components/public/page-hero";
import { CTASection } from "@/components/public/cta-section";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionImage } from "@/components/ui/section-image";

type Props = {
    eyebrow: string;
    title: string;
    highlight?: string;
    description: string;
    image: string;
    imageAlt: string;
    introTitle: string;
    introDescription: string;
    introImage: string;
    introImageAlt: string;
    cardsTitle: string;
    cardsDescription: string;
    cards: { title: string; description: string; href?: string }[];
    note?: string;
    ctaTitle?: string;
    ctaDescription?: string;
};

export function MarketingPage(props: Props) {
    return (
        <PublicLayout>
            <PageHero
                eyebrow={props.eyebrow}
                title={props.title}
                highlight={props.highlight}
                description={props.description}
                image={props.image}
                imageAlt={props.imageAlt}
            />

            <section id="page-content" className="py-24 sm:py-32">
                <div className="container-wide grid items-center gap-14 lg:grid-cols-2">
                    <div>
                        <SectionHeading
                            eyebrow="Our approach"
                            title={props.introTitle}
                            description={props.introDescription}
                        />

                        <div className="mt-8 space-y-4">
                            {props.cards.slice(0, 3).map((card) => (
                                <div key={card.title} className="flex gap-3">
                                    <CheckCircle2 className="mt-1 shrink-0 text-[var(--aqua)]" size={19} />
                                    <div>
                                        <h3 className="font-semibold text-[var(--foreground)]">
                                            {card.title}
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <SectionImage
                        src={props.introImage}
                        alt={props.introImageAlt}
                        className="h-[390px] sm:h-[510px]"
                    />
                </div>
            </section>

            <section className="bg-[var(--surface)] py-24 sm:py-28">
                <div className="container-wide">
                    <SectionHeading
                        eyebrow="Explore more"
                        title={props.cardsTitle}
                        description={props.cardsDescription}
                    />

                    <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {props.cards.map((card, index) => (
                            <AnimatedReveal key={card.title} delay={index * 0.08}>
                                <div className="group h-full rounded-[24px] border border-[var(--border)] bg-[var(--background)] p-7 transition duration-500 hover:-translate-y-2 hover:border-[#00b8a9]/50">
                                    <span className="text-xs font-bold tracking-[.2em] text-[var(--aqua)]">
                                        0{index + 1}
                                    </span>

                                    <h3 className="mt-7 text-xl font-semibold text-[var(--foreground)]">
                                        {card.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                                        {card.description}
                                    </p>

                                    {card.href && (
                                        <Link
                                            href={card.href}
                                            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[var(--aqua)]"
                                        >
                                            Explore <ArrowUpRight size={16} />
                                        </Link>
                                    )}
                                </div>
                            </AnimatedReveal>
                        ))}
                    </div>

                    {props.note && (
                        <p className="mt-9 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 text-sm leading-7 text-[var(--muted)]">
                            {props.note}
                        </p>
                    )}
                </div>
            </section>

            <CTASection
                title={props.ctaTitle}
                description={props.ctaDescription}
            />
        </PublicLayout>
    );
}
