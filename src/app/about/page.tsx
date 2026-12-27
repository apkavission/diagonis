
import type { Metadata } from "next";
import { MarketingPage } from "@/components/public/marketing-page";
import { pageContent } from "@/data/page-content";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about the values and approach behind NexaLab Diagnostics."
};

export default function AboutPage() {
    return <MarketingPage {...pageContent.about} />;
}
