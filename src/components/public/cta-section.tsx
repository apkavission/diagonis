
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { AnimatedButton } from "@/components/ui/animated-button";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { publicImages } from "@/data/public-content";

type Props = {
    title?: string;
    description?: string;
};

export function CTASection({
    title = "Your next step towards clearer insights.",
    description = "Explore the diagnostic services and appointment information available through our platform.",
}: Props) {
    return (
        <section className="container-wide pb-24 sm:pb-32">
            <div className="relative overflow-hidden rounded-[30px] bg-[#092b3b] px-7 py-16 sm:px-14 sm:py-20">
                <Image
                    src={publicImages.laboratory}
                    alt="Modern laboratory environment"
                    fill
                    sizes="100vw"
                    className="object-cover opacity-25"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#061a28]/95 via-[#092b3b]/85 to-[#092b3b]/60" />

                <div className="relative mx-auto max-w-3xl text-center">
                    <AnimatedReveal>
                        <Sparkles className="mx-auto text-[#43d9d0]" size={28} />

                        <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-.05em] text-white sm:text-5xl">
                            {title}
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                            {description}
                        </p>

                        <div className="mt-9 flex justify-center">
                            <AnimatedButton href="/book-test">
                                Request an appointment
                            </AnimatedButton>
                        </div>
                    </AnimatedReveal>
                </div>

                <ArrowUpRight className="absolute right-8 top-8 hidden text-white/20 sm:block" size={45} />
            </div>
        </section>
    );
}
