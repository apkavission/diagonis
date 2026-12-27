
import type { Metadata } from "next";
import { MarketingPage } from "@/components/public/marketing-page";
import { pageContent } from "@/data/page-content";

export const metadata: Metadata = {
    title: "How It Works",
    description: "Understand the diagnostic patient journey."
};

export default function HowItWorksPage() {
    return <MarketingPage {...pageContent["how-it-works"]} />;
}
