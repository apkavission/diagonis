
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/public-content";

export function FAQAccordion() {
    const [active, setActive] = useState<number | null>(0);

    return (
        <div className="space-y-3">
            {faqs.map((faq, index) => {
                const isOpen = active === index;

                return (
                    <div
                        key={faq.question}
                        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                    >
                        <button
                            onClick={() => setActive(isOpen ? null : index)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                        >
                            <span className="text-sm font-semibold text-[var(--foreground)] sm:text-base">
                                {faq.question}
                            </span>

                            <motion.span
                                animate={{ rotate: isOpen ? 180 : 0 }}
                                className="shrink-0 text-[var(--aqua)]"
                            >
                                <ChevronDown size={20} />
                            </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.28 }}
                                >
                                    <p className="px-5 pb-6 text-sm leading-7 text-[var(--muted)] sm:px-7">
                                        {faq.answer}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}
