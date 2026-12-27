
import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PublicLayout } from "@/components/layout/public-layout";
import { PageHero } from "@/components/public/page-hero";
import { ContactForm } from "@/components/public/contact-form";
import { publicImages } from "@/data/public-content";

export const metadata: Metadata = {
    title: "Contact",
    description: "Contact the diagnostic centre for service and appointment enquiries."
};

export default function ContactPage() {
    const items = [
        { icon: MapPin, title: "Location", text: "Business address to be confirmed" },
        { icon: Phone, title: "Phone", text: "Official phone number to be configured" },
        { icon: Mail, title: "Email", text: "Official email to be configured" },
        { icon: Clock, title: "Working hours", text: "Confirmed operating hours to be configured" }
    ];

    return (
        <PublicLayout>
            <PageHero
                eyebrow="Contact our team"
                title="Let's start a"
                highlight="conversation."
                description="Have a question about laboratory services, test information, or appointments? Get in touch."
                image={publicImages.consultation}
                imageAlt="Healthcare professional"
            />

            <section id="page-content" className="py-24 sm:py-28">
                <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
                    <div>
                        <span className="eyebrow">Get in touch</span>
                        <h2 className="mt-5 text-4xl font-semibold tracking-[-.05em] text-[var(--foreground)]">
                            We're here to help.
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                            Contact information is kept configurable so the actual business
                            details can be added after verification.
                        </p>

                        <div className="mt-10 space-y-5">
                            {items.map(({ icon: Icon, title, text }) => (
                                <div key={title} className="flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00b8a9]/10 text-[var(--aqua)]">
                                        <Icon size={20} />
                                    </span>
                                    <div>
                                        <h3 className="text-sm font-bold text-[var(--foreground)]">{title}</h3>
                                        <p className="mt-1 text-sm text-[var(--muted)]">{text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9">
                        <h3 className="text-2xl font-semibold text-[var(--foreground)]">
                            Send an enquiry
                        </h3>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Complete the form below.
                        </p>
                        <div className="mt-8">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
