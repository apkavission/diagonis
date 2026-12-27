
"use client";

import { useMemo, useState } from "react";
import { Search, ArrowUpRight, FlaskConical } from "lucide-react";
import Link from "next/link";
import { serviceCategories } from "@/data/public-content";

export function TestDirectory() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    const categories = useMemo(() => {
        return serviceCategories.filter((item) => {
            const matchesSearch = `${item.title} ${item.description}`
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                category === "all" || item.slug === category;

            return matchesSearch && matchesCategory;
        });
    }, [search, category]);

    return (
        <div>
            <div className="glass-panel flex flex-col gap-4 rounded-2xl p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search laboratory categories..."
                        className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pl-12 pr-4 text-sm text-[var(--foreground)] outline-none focus:border-[#00b8a9]"
                    />
                </div>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="h-12 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-sm text-[var(--foreground)] outline-none focus:border-[#00b8a9]"
                >
                    <option value="all">All categories</option>
                    {serviceCategories.map((item) => (
                        <option key={item.slug} value={item.slug}>
                            {item.title}
                        </option>
                    ))}
                </select>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((item) => (
                    <Link
                        key={item.slug}
                        href={`/services/${item.slug}`}
                        className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#00b8a9]/50"
                    >
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00b8a9]/10 text-[var(--aqua)]">
                            <FlaskConical size={23} />
                        </span>

                        <h3 className="mt-6 font-semibold text-[var(--foreground)]">
                            {item.title}
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                            {item.description}
                        </p>

                        <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[var(--aqua)]">
                            Explore category <ArrowUpRight size={15} />
                        </span>
                    </Link>
                ))}
            </div>

            {categories.length === 0 && (
                <div className="mt-8 rounded-2xl border border-dashed border-[var(--border)] p-12 text-center">
                    <FlaskConical className="mx-auto text-[var(--muted)]" size={32} />
                    <h3 className="mt-4 font-semibold text-[var(--foreground)]">
                        No matching categories
                    </h3>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                        Try another search term.
                    </p>
                </div>
            )}

            <p className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-7 text-[var(--muted)]">
                The individual test catalogue, test preparation instructions, sample
                types, turnaround times, and GHS prices will be populated only from
                laboratory-approved information. No unverified test is currently
                advertised as available.
            </p>
        </div>
    );
}
