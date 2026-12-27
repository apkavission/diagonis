
import type { Metadata } from "next";
import { MarketingPage } from "@/components/public/marketing-page";
import { pageContent } from "@/data/page-content";

export const metadata: Metadata = {
    title: "Our Team",
    description: "Meet the verified professionals behind the diagnostic experience."
};

export default function TeamPage() {
    return <MarketingPage {...pageContent.team} />;
}
