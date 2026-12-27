
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicLayout } from "@/components/layout/public-layout";
import { PageHero } from "@/components/public/page-hero";
import { CTASection } from "@/components/public/cta-section";
import { SectionImage } from "@/components/ui/section-image";
import { serviceDetails } from "@/data/public-content";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return serviceDetails.map((service) => ({
        slug: service.slug
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = serviceDetails.find((item) => item.slug === slug);

    return {
        title: service?.title ?? "Service",
        description: service?.description ?? "Diagnostic service information."
    };
}

export default async function ServiceDetailPage({ params }: Props) {
    const { slug } = await params;
    const service = serviceDetails.find((item) => item.slug === slug);

    if (!service) notFound();

    return (
        <PublicLayout>
            <PageHero
                eyebrow="Diagnostic service category"
                title={service.title}
                highlight="information."
                description={service.description}
                image={service.image}
                imageAlt={`${service.title} laboratory`}
            />

            <section id="page-content" className="py-24">
                <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
                    <div>
                        <span className="eyebrow">Service information</span>

                        <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                            Understand this diagnostic category.
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-[var(--muted)]">
                            {service.description}
                        </p>

                        <p className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-7 text-[var(--muted)]">
                            {service.note}
                        </p>

                        <p className="mt-4 text-xs text-[var(--aqua)]">
                            {service.availability}
                        </p>
                    </div>

                    <SectionImage
                        src={service.image}
                        alt={service.title}
                        className="h-[360px] sm:h-[470px]"
                    />
                </div>
            </section>

            <CTASection
                title="Need information about an investigation?"
                description="Contact the centre to confirm available tests, requirements, and appointment options."
            />
        </PublicLayout>
    );
}
