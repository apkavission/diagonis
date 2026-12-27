
import type { Metadata } from "next";
import { MarketingPage } from "@/components/public/marketing-page";
import { pageContent } from "@/data/page-content";

export const metadata: Metadata = {
    title: "Patient Information",
    description: "Find patient booking, preparation, and report access information."
};

export default function PatientInformationPage() {
    return <MarketingPage {...pageContent["patient-information"]} />;
}
