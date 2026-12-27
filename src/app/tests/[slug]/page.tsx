
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicLayout } from "@/components/layout/public-layout";
import { PageHero } from "@/components/public/page-hero";
import { CTASection } from "@/components/public/cta-section";
import { publicImages } from "@/data/public-content";

type Props = {
    params: Promise<{ slug: string }>;
};

export const metadata: Metadata = {
    title: "Laboratory Test Information"
};

export default async function TestDetailPage({ params }: Props) {
    const { slug } = await params;

    // Published test records will be loaded from Supabase in Phase 3/4.
    // Do not invent test information for unknown slugs.
    if (!slug) notFound();

    notFound();
}
