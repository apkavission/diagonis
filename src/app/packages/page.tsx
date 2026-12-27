
import type { Metadata } from "next";
import { PackageSearch, ArrowUpRight } from "lucide-react";
import { PublicLayout } from "@/components/layout/public-layout";
import { PageHero } from "@/components/public/page-hero";
import { CTASection } from "@/components/public/cta-section";
import { publicImages } from "@/data/public-content";

export const metadata: Metadata = {
    title: "Health Packages",
    description: "Explore approved diagnostic and preventive screening packages."
};

export default function PackagesPage() {
    return (
        <PublicLayout>
            <PageHero
                eyebrow="Health packages"
                title="A considered approach to"
                highlight="health screening."
                description="Explore health screening packages when they are approved and made available by the diagnostic centre."
                image={publicImages.healthcare}
                imageAlt="Healthcare consultation environment"
            />

            <section id="page-content" className="container-wide py-24">
                <div className="mx-auto max-w-2xl rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-9 text-center sm:p-14">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#00b8a9]/10 text-[var(--aqua)]">
                        <PackageSearch size={29} />
                    </span>

                    <h2 className="mt-7 text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
                        Packages are being prepared.
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                        Approved package details, included investigations, pricing in GHS,
                        and availability will appear here once configured by the centre.
                    </p>

                    <a
                        href="/contact"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--aqua)]"
                    >
                        Ask about available packages <ArrowUpRight size={17} />
                    </a>
                </div>
            </section>

            <CTASection
                title="Looking for a suitable screening option?"
                description="Speak with the diagnostic centre about its currently approved health packages."
            />
        </PublicLayout>
    );
}
