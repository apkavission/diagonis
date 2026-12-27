
import type { Metadata } from "next";
import { PublicLayout } from "@/components/layout/public-layout";
import { PageHero } from "@/components/public/page-hero";
import { TestDirectory } from "@/components/public/test-directory";
import { publicImages } from "@/data/public-content";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTASection } from "@/components/public/cta-section";

export const metadata: Metadata = {
    title: "Laboratory Test Directory",
    description: "Explore laboratory test categories and approved test information."
};

export default function TestsPage() {
    return (
        <PublicLayout>
            <PageHero
                eyebrow="Test directory"
                title="Find the information"
                highlight="you need."
                description="Explore diagnostic categories and discover approved laboratory test information."
                image={publicImages.samples}
                imageAlt="Laboratory sample preparation"
            />

            <section id="page-content" className="py-24 sm:py-28">
                <div className="container-wide">
                    <SectionHeading
                        eyebrow="Explore the catalogue"
                        title="Search laboratory categories."
                        description="Find a category using the search and filter tools below."
                    />

                    <div className="mt-12">
                        <TestDirectory />
                    </div>
                </div>
            </section>

            <CTASection
                title="Need help finding a test?"
                description="Contact the diagnostic centre to confirm the availability and requirements of a specific investigation."
            />
        </PublicLayout>
    );
}
