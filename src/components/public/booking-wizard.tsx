
"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, CalendarDays, ClipboardList } from "lucide-react";
import { serviceCategories } from "@/data/public-content";

const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-sm text-[var(--foreground)] outline-none focus:border-[#00b8a9]";

type BookingDetails = {
    category: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    preference: string;
};

export function BookingWizard() {
    const [step, setStep] = useState(0);
    const [review, setReview] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);
    const [data, setData] = useState<BookingDetails>({
        category: "",
        name: "",
        email: "",
        phone: "",
        date: "",
        preference: "centre"
    });

    const update = (key: keyof BookingDetails, value: string) => {
        setData((current) => ({ ...current, [key]: value }));
        setErrors([]);
    };

    const validate = () => {
        const nextErrors: string[] = [];

        if (step === 0 && !data.category) {
            nextErrors.push("Please select a service category.");
        }

        if (step === 1) {
            if (data.name.trim().length < 2) nextErrors.push("Enter your full name.");
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) nextErrors.push("Enter a valid email address.");
            if (data.phone.trim().length < 7) nextErrors.push("Enter a valid phone number.");
            if (!data.date) nextErrors.push("Choose a preferred date.");
        }

        setErrors(nextErrors);
        return nextErrors.length === 0;
    };

    const next = () => {
        if (validate()) setStep((current) => Math.min(current + 1, 2));
    };

    const steps = ["Choose category", "Patient details", "Review request"];

    return (
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-9">
            <div className="mb-9 grid grid-cols-3 gap-2">
                {steps.map((label, index) => (
                    <div key={label}>
                        <div className={`h-1.5 rounded-full ${index <= step ? "bg-[#00b8a9]" : "bg-[var(--surface-2)]"}`} />
                        <p className={`mt-3 text-[10px] font-bold sm:text-xs ${index === step ? "text-[var(--aqua)]" : "text-[var(--muted)]"}`}>
                            {String(index + 1).padStart(2, "0")} / {label}
                        </p>
                    </div>
                ))}
            </div>

            {step === 0 && (
                <div>
                    <h2 className="text-2xl font-semibold text-[var(--foreground)]">
                        What are you enquiring about?
                    </h2>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                        Choose a proposed service category.
                    </p>

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        {serviceCategories.map((item) => (
                            <button
                                type="button"
                                key={item.slug}
                                onClick={() => update("category", item.slug)}
                                className={`rounded-2xl border p-5 text-left transition ${data.category === item.slug ? "border-[#00b8a9] bg-[#00b8a9]/10" : "border-[var(--border)] bg-[var(--background)] hover:border-[#00b8a9]/50"}`}
                            >
                                <span className="flex items-center justify-between gap-3">
                                    <span className="text-sm font-semibold text-[var(--foreground)]">{item.title}</span>
                                    {data.category === item.slug && <Check size={17} className="text-[var(--aqua)]" />}
                                </span>
                                <span className="mt-2 block text-xs leading-5 text-[var(--muted)]">{item.description}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 1 && (
                <div>
                    <h2 className="text-2xl font-semibold text-[var(--foreground)]">
                        Your contact information
                    </h2>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                        Enter the details needed for an appointment enquiry.
                    </p>

                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                        <label className="text-sm font-semibold text-[var(--foreground)]">
                            Full name
                            <input className={inputClass} value={data.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" />
                        </label>

                        <label className="text-sm font-semibold text-[var(--foreground)]">
                            Email
                            <input type="email" className={inputClass} value={data.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
                        </label>

                        <label className="text-sm font-semibold text-[var(--foreground)]">
                            Phone number
                            <input type="tel" className={inputClass} value={data.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Your phone number" />
                        </label>

                        <label className="text-sm font-semibold text-[var(--foreground)]">
                            Preferred date
                            <input type="date" min={new Date().toISOString().split("T")[0]} className={inputClass} value={data.date} onChange={(e) => update("date", e.target.value)} />
                        </label>
                    </div>

                    <label className="mt-5 block text-sm font-semibold text-[var(--foreground)]">
                        Preferred arrangement
                        <select className={inputClass} value={data.preference} onChange={(e) => update("preference", e.target.value)}>
                            <option value="centre">Visit the centre</option>
                            <option value="collection">Ask about sample collection availability</option>
                        </select>
                    </label>
                </div>
            )}

            {step === 2 && (
                <div>
                    <span className="eyebrow">Review your enquiry</span>
                    <h2 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">
                        Check your details.
                    </h2>

                    <div className="mt-7 space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6">
                        <p className="flex items-center gap-3 text-sm text-[var(--muted)]"><ClipboardList size={18} className="text-[var(--aqua)]" /> Category: <strong className="text-[var(--foreground)]">{serviceCategories.find((item) => item.slug === data.category)?.title}</strong></p>
                        <p className="text-sm text-[var(--muted)]">Patient: <strong className="text-[var(--foreground)]">{data.name}</strong></p>
                        <p className="text-sm text-[var(--muted)]">Email: <strong className="text-[var(--foreground)]">{data.email}</strong></p>
                        <p className="text-sm text-[var(--muted)]">Phone: <strong className="text-[var(--foreground)]">{data.phone}</strong></p>
                        <p className="flex items-center gap-3 text-sm text-[var(--muted)]"><CalendarDays size={18} className="text-[var(--aqua)]" /> Preferred date: <strong className="text-[var(--foreground)]">{data.date}</strong></p>
                        <p className="text-sm text-[var(--muted)]">Preference: <strong className="text-[var(--foreground)]">{data.preference === "centre" ? "Centre visit" : "Collection availability enquiry"}</strong></p>
                    </div>

                    <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs leading-6 text-[var(--muted)]">
                        Preview only. No appointment has been created or confirmed. The
                        booking service, real availability, and secure submission will be
                        connected in the backend phase.
                    </div>

                    {review && (
                        <p className="mt-4 text-sm text-[var(--aqua)]">
                            Your details have been reviewed locally. No information was sent.
                        </p>
                    )}
                </div>
            )}

            {errors.length > 0 && (
                <div role="alert" className="mt-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                    {errors.map((error) => (
                        <p key={error} className="text-xs leading-6 text-red-400">{error}</p>
                    ))}
                </div>
            )}

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
                <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => { setStep((current) => current - 1); setErrors([]); }}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[#00b8a9] disabled:cursor-not-allowed disabled:opacity-30"
                >
                    <ChevronLeft size={17} /> Back
                </button>

                {step < 2 ? (
                    <button
                        type="button"
                        onClick={next}
                        className="cta-glow inline-flex items-center gap-2 rounded-full bg-[#00b8a9] px-6 py-3 text-sm font-bold text-[#062333]"
                    >
                        Continue <ChevronRight size={17} />
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={() => setReview(true)}
                        className="cta-glow rounded-full bg-[#00b8a9] px-6 py-3 text-sm font-bold text-[#062333]"
                    >
                        Review completed
                    </button>
                )}
            </div>
        </div>
    );
}
