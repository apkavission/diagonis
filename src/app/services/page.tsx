
import type { Metadata } from "next";
import { MarketingPage } from "@/components/public/marketing-page";
import { pageContent } from "@/data/page-content";

export const metadata: Metadata = {
    title: "Diagnostic Services",
    description: "Explore diagnostic laboratory service categories."
};

export default function ServicesPage() {
    return <MarketingPage {...pageContent.services} />;
}
