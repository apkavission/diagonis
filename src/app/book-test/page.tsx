
import type { Metadata } from "next";
import { PublicLayout } from "@/components/layout/public-layout";
import { PageHero } from "@/components/public/page-hero";
import { BookingWizard } from "@/components/public/booking-wizard";
import { publicImages } from "@/data/public-content";

export const metadata: Metadata = {
    title: "Book a Test",
    description: "Submit a diagnostic appointment enquiry."
};

export default function BookTestPage() {
    return (
        <PublicLayout>
            <PageHero
                eyebrow="Appointment request"
                title="Your diagnostic journey"
                highlight="starts here."
                description="Select a category, enter your details, and review your appointment enquiry."
                image={publicImages.consultation}
                imageAlt="Healthcare professional supporting a patient"
            />

            <section id="page-content" className="container-wide py-20 sm:py-28">
                <div className="mx-auto max-w-3xl">
                    <BookingWizard />
                </div>
            </section>
        </PublicLayout>
    );
}
