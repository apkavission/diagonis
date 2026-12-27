
import type { Metadata } from "next";
import { MarketingPage } from "@/components/public/marketing-page";
import { pageContent } from "@/data/page-content";

export const metadata: Metadata = {
    title: "Health Resources",
    description: "Explore educational laboratory and health awareness resources."
};

export default function ResourcesPage() {
    return <MarketingPage {...pageContent.resources} />;
}
