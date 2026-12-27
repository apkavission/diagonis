
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity, ArrowDown, ArrowUpRight, Microscope,
  ShieldCheck, Sparkles, TestTube2, Clock3
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PublicLayout } from "@/components/layout/public-layout";
import { AnimatedButton } from "@/components/ui/animated-button";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionImage } from "@/components/ui/section-image";
import { FAQAccordion } from "@/components/public/faq-accordion";
import { CTASection } from "@/components/public/cta-section";
import { publicImages, processSteps, serviceCategories } from "@/data/public-content";

const features = [
  {
    icon: Microscope,
    title: "Science-led approach",
    description: "A diagnostic experience designed around responsible laboratory processes."
  },
  {
    icon: ShieldCheck,
    title: "Patient privacy",
    description: "A secure digital experience for personal and diagnostic information."
  },
  {
    icon: Activity,
    title: "Clear communication",
    description: "Know what to expect as you move through the diagnostic journey."
  }
];

export function HomePage() {
  const reduceMotion = useReducedMotion();
  const heroVideo = process.env.NEXT_PUBLIC_HERO_VIDEO_URL;

  return (
    <PublicLayout>
      {/* CINEMATIC HERO */}
      <section className="relative flex min-h-[760px] items-end overflow-hidden bg-[#061a28] pb-20 pt-40 sm:min-h-[900px] sm:pb-28">
        <Image
          src={publicImages.hero}
          alt="Modern medical diagnostic laboratory"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-65"
        />

        {heroVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={publicImages.hero}
            className="absolute inset-0 h-full w-full object-cover opacity-65"
            aria-label="Laboratory environment video"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#041824]/95 via-[#041824]/65 to-[#041824]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071b2b]/80 via-transparent to-transparent" />
        <div className="grid-glow absolute inset-0 opacity-40" />

        <div className="absolute -right-24 top-40 h-96 w-96 rounded-full bg-[#00b8a9]/20 blur-[120px]" />
        <div className="absolute bottom-20 left-1/3 h-64 w-64 rounded-full bg-[#43d9d0]/10 blur-[100px]" />

        <div className="container-wide relative z-10 grid items-end gap-12 lg:grid-cols-[1fr_320px]">
          <div className="max-w-5xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .7 }}
              className="eyebrow"
            >
              Diagnostics · Science · Patient confidence
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 45, filter: "blur(14px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: .12, ease: [.22, 1, .36, 1] }}
              className="mt-8 max-w-5xl text-[clamp(3.3rem,8.5vw,8rem)] font-semibold leading-[.91] tracking-[-.078em] text-white"
            >
              PRECISION IN
              <br />
              <span className="gradient-text">EVERY TEST.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, delay: .35 }}
              className="mt-8 max-w-xl text-base leading-8 text-white/75 sm:text-lg"
            >
              Clarity behind every result. Discover a more considered
              diagnostic experience built around science, technology,
              and patient confidence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, delay: .48 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <AnimatedButton href="/book-test">Request an appointment</AnimatedButton>
              <AnimatedButton href="/services" variant="secondary" className="border-white/25 bg-white/10 text-white hover:bg-white/15">
                Explore services
              </AnimatedButton>
            </motion.div>

            <a
              href="#introduction"
              className="mt-14 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[.18em] text-white/60 transition hover:text-[#43d9d0]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25">
                <ArrowDown size={15} />
              </span>
              Discover NexaLab
            </a>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 35, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: .9, delay: .55 }}
            className="glass-panel float-slow hidden rounded-[26px] p-6 text-white lg:block"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[.18em] text-white/60">
                The science of clarity
              </span>
              <Activity className="text-[#43d9d0]" size={21} />
            </div>

            <div className="mt-8 flex items-end gap-2">
              {[30, 48, 39, 68, 54, 82, 61, 92, 70, 100].map((height, i) => (
                <motion.span
                  key={i}
                  initial={{ height: 4 }}
                  animate={{ height: `${height}px` }}
                  transition={{ duration: .7, delay: .6 + i * .05 }}
                  className="w-full rounded-full bg-gradient-to-t from-[#00b8a9] to-[#b8f3df]"
                />
              ))}
            </div>

            <p className="mt-6 text-sm leading-6 text-white/65">
              Connecting laboratory processes with a clearer patient experience.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#43d9d0]">
              <Sparkles size={15} />
              Precision meets patient experience
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="introduction" className="py-24 sm:py-32">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="A new perspective"
              title="Your health deserves more than just a test."
              description="The diagnostic experience should be clear, understandable, and centred around the people it serves. NexaLab brings the digital patient journey and laboratory operations together."
            />

            <AnimatedReveal delay={.15}>
              <div className="mt-9">
                <AnimatedButton href="/about">Discover our approach</AnimatedButton>
              </div>
            </AnimatedReveal>
          </div>

          <div className="relative">
            <SectionImage
              src={publicImages.laboratory}
              alt="Bright modern diagnostic laboratory"
              className="h-[370px] sm:h-[500px]"
            />

            <div className="glass-panel float-delayed absolute -bottom-6 left-4 max-w-[260px] rounded-2xl p-5 sm:left-[-25px]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00b8a9]/15 text-[var(--aqua)]">
                <Microscope size={22} />
              </span>
              <h3 className="mt-4 text-sm font-bold text-[var(--foreground)]">
                Science with purpose
              </h3>
              <p className="mt-2 text-xs leading-5 text-[var(--muted)]">
                Every stage designed with responsibility and clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[var(--surface)] py-24 sm:py-28">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Explore diagnostic categories"
            title="The science behind better insights."
            description="Explore the proposed service categories. Actual test availability will be confirmed by the laboratory."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((item, index) => (
              <AnimatedReveal key={item.slug} delay={index * .07}>
                <Link
                  href={`/services/${item.slug}`}
                  className="group relative block h-full overflow-hidden rounded-[25px] border border-[var(--border)] bg-[var(--background)]"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071b2b]/80 to-transparent" />
                    <span className="absolute bottom-5 left-6 text-xs font-bold uppercase tracking-[.18em] text-[#43d9d0]">
                      Diagnostic category 0{index + 1}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold text-[var(--foreground)]">
                        {item.title}
                      </h3>
                      <ArrowUpRight size={19} className="text-[var(--aqua)] transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>

                    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </AnimatedReveal>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <AnimatedButton href="/services" variant="secondary">
              View all categories
            </AnimatedButton>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 sm:py-32">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-2">
          <SectionImage
            src={publicImages.scientist}
            alt="Laboratory specialist working with diagnostic equipment"
            className="h-[380px] sm:h-[490px]"
          />

          <div>
            <SectionHeading
              eyebrow="Why the experience matters"
              title="Trust is built at every step."
              description="From understanding a test to accessing a report, every interaction should respect patient privacy and professional responsibility."
            />

            <div className="mt-9 space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <AnimatedReveal key={feature.title} delay={index * .1}>
                    <div className="flex gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00b8a9]/10 text-[var(--aqua)]">
                        <Icon size={22} />
                      </span>
                      <div>
                        <h3 className="font-semibold text-[var(--foreground)]">{feature.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{feature.description}</p>
                      </div>
                    </div>
                  </AnimatedReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PATIENT JOURNEY */}
      <section className="bg-[var(--surface)] py-24 sm:py-28">
        <div className="container-wide">
          <SectionHeading
            eyebrow="How it works"
            title="Six steps. One connected journey."
            description="A general diagnostic workflow, subject to the laboratory's approved operating procedures."
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <AnimatedReveal key={step.number} delay={index * .08}>
                <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#00b8a9]/50">
                  <span className="text-3xl font-semibold tracking-[-.06em] text-[#00b8a9]">
                    {step.number}
                  </span>
                  <h3 className="mt-7 text-lg font-semibold text-[var(--foreground)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {step.description}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <AnimatedButton href="/how-it-works">Explore the full process</AnimatedButton>
          </div>
        </div>
      </section>

      {/* PATIENT CONVENIENCE */}
      <section className="py-24 sm:py-32">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Patient experience"
              title="Less uncertainty. More clarity."
              description="The planned patient portal will bring appointment information, test history, secure reports, and billing information together."
            />

            <div className="mt-9 space-y-4">
              {[
                "Appointment and booking information",
                "Personal test history",
                "Secure laboratory report access",
                "Invoice and payment records"
              ].map((text) => (
                <div key={text} className="flex items-center gap-3 text-sm text-[var(--muted)]">
                  <ShieldCheck size={19} className="text-[var(--aqua)]" />
                  {text}
                </div>
              ))}
            </div>

            <div className="mt-9">
              <AnimatedButton href="/patient-information" variant="secondary">
                Patient information
              </AnimatedButton>
            </div>
          </div>

          <SectionImage
            src={publicImages.healthcare}
            alt="Healthcare professional supporting patient care"
            className="h-[360px] sm:h-[470px]"
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[var(--surface)] py-24 sm:py-28">
        <div className="container-wide grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="Good questions deserve clear answers."
              description="Find general information about bookings, test preparation, and report access."
            />

            <Link href="/patient-information" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--aqua)]">
              More patient information <ArrowUpRight size={17} />
            </Link>
          </div>

          <FAQAccordion />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pt-24">
        <div className="container-wide mb-24">
          <AnimatedReveal>
            <div className="relative overflow-hidden rounded-[30px] bg-[#092b3b] px-7 py-16 text-center sm:px-14 sm:py-20">
              <Image
                src={publicImages.research}
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#061a28]/95 to-[#092b3b]/80" />

              <div className="relative mx-auto max-w-3xl">
                <Sparkles className="mx-auto text-[#43d9d0]" size={27} />
                <h2 className="mt-6 text-3xl font-semibold tracking-[-.05em] text-white sm:text-5xl">
                  Clarity behind every result. Confidence in every step.
                </h2>
                <p className="mt-5 text-sm leading-7 text-white/65">
                  Explore the diagnostic experience and available information.
                </p>
                <div className="mt-9 flex justify-center">
                  <AnimatedButton href="/book-test">Request an appointment</AnimatedButton>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </section>
    </PublicLayout>
  );
}
