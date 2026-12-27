"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import {
    Activity,
    ArrowUpRight,
    Bell,
    CalendarDays,
    CheckCircle2,
    ChevronDown,
    Clock3,
    ClipboardList,
    FileText,
    FlaskConical,
    HeartPulse,
    Home,
    LogOut,
    Menu,
    Microscope,
    Moon,
    Search,
    Settings,
    ShieldCheck,
    Sun,
    TestTube2,
    Users,
    Wallet,
    X,
    type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "@/components/providers/theme-provider";
import {
    clearDemoSession,
    getDashboardPath,
    getDemoSession,
    type DemoRole,
    type DemoSession,
} from "@/lib/demo-auth";


type DashboardProps = {
    role: DemoRole;
};

type NavItem = {
    label: string;
    icon: LucideIcon;
};

const roleConfig = {
    patient: {
        title: "Patient Portal",
        subtitle: "Your health, clearly connected.",
        accent: "#24C6A5",
        soft: "rgba(36,198,165,.12)",
        gradient: "from-[#123D37] to-[#0D252C]",
        icon: HeartPulse,
        navigation: [
            { label: "Overview", icon: Home },
            { label: "Appointments", icon: CalendarDays },
            { label: "My reports", icon: FileText },
            { label: "Test history", icon: ClipboardList },
            { label: "Invoices", icon: Wallet },
            { label: "My profile", icon: Users },
        ],
    },
    staff: {
        title: "Staff Workspace",
        subtitle: "Your laboratory workspace.",
        accent: "#75A9FF",
        soft: "rgba(117,169,255,.12)",
        gradient: "from-[#1C3559] to-[#111F35]",
        icon: Microscope,
        navigation: [
            { label: "Overview", icon: Home },
            { label: "Assigned samples", icon: TestTube2 },
            { label: "Test processing", icon: FlaskConical },
            { label: "Report workflow", icon: FileText },
            { label: "Schedule", icon: CalendarDays },
            { label: "My profile", icon: Users },
        ],
    },
    admin: {
        title: "Administration",
        subtitle: "Control centre operations.",
        accent: "#EAB85C",
        soft: "rgba(234,184,92,.12)",
        gradient: "from-[#49351D] to-[#282116]",
        icon: ShieldCheck,
        navigation: [
            { label: "Overview", icon: Home },
            { label: "Patients", icon: Users },
            { label: "Staff management", icon: Microscope },
            { label: "Bookings", icon: CalendarDays },
            { label: "Diagnostic tests", icon: FlaskConical },
            { label: "Reports", icon: FileText },
            { label: "Settings", icon: Settings },
        ],
    },
} satisfies Record<DemoRole, {
    title: string;
    subtitle: string;
    accent: string;
    soft: string;
    gradient: string;
    icon: LucideIcon;
    navigation: NavItem[];
}>;

const initialTasks = [
    { id: 1, title: "Review today's appointments", done: false },
    { id: 2, title: "Check pending report updates", done: false },
    { id: 3, title: "Review profile information", done: true },
];

const activityItems = [
    {
        title: "Demo appointment created",
        description: "Sample appointment record",
        time: "Today",
        icon: CalendarDays,
    },
    {
        title: "Report status updated",
        description: "Demo report workflow",
        time: "Yesterday",
        icon: FileText,
    },
    {
        title: "Profile information reviewed",
        description: "Demo account activity",
        time: "Earlier",
        icon: CheckCircle2,
    },
];

const demoStats = {
    patient: [
        { label: "Appointments", value: "03", change: "Demo records", icon: CalendarDays },
        { label: "Available reports", value: "02", change: "Sample data", icon: FileText },
        { label: "Tests completed", value: "08", change: "Demo history", icon: FlaskConical },
        { label: "Pending payments", value: "01", change: "Demo invoice", icon: Wallet },
    ],
    staff: [
        { label: "Assigned samples", value: "18", change: "Demo records", icon: TestTube2 },
        { label: "Pending tests", value: "06", change: "Sample workflow", icon: Clock3 },
        { label: "Processed today", value: "12", change: "Demo activity", icon: CheckCircle2 },
        { label: "Reports to review", value: "04", change: "Sample records", icon: FileText },
    ],
    admin: [
        { label: "Total patients", value: "248", change: "Demo records", icon: Users },
        { label: "Active staff", value: "16", change: "Sample accounts", icon: Microscope },
        { label: "Today's bookings", value: "32", change: "Demo bookings", icon: CalendarDays },
        { label: "Pending reports", value: "07", change: "Sample workflow", icon: FileText },
    ],
};

const sectionContent: Record<string, { heading: string; description: string; items: string[] }> = {
    Appointments: {
        heading: "Appointments",
        description: "Your upcoming and previous appointment records.",
        items: ["General diagnostic consultation", "Sample collection appointment", "Routine test appointment"],
    },
    "My reports": {
        heading: "My reports",
        description: "Demo report library. No real medical reports are stored here.",
        items: ["Complete Blood Count — Demo record", "Lipid Profile — Demo record"],
    },
    "Test history": {
        heading: "Test history",
        description: "Your sample test history in this preview.",
        items: ["Blood test — Completed", "Urine analysis — Completed", "Lipid profile — Processing"],
    },
    Invoices: {
        heading: "Invoices",
        description: "Sample invoices for the local demonstration.",
        items: ["INV-DEMO-001 — Pending", "INV-DEMO-002 — Paid"],
    },
    "My profile": {
        heading: "My profile",
        description: "Your local demo profile information.",
        items: ["Name: Demo User", "Email: demo@nexalab.demo", "Account: Demonstration only"],
    },
    "Assigned samples": {
        heading: "Assigned samples",
        description: "Sample assignments for the staff demonstration.",
        items: ["SMP-DEMO-001 — Received", "SMP-DEMO-002 — Processing", "SMP-DEMO-003 — Awaiting review"],
    },
    "Test processing": {
        heading: "Test processing",
        description: "Illustrative laboratory workflow. No real tests are processed.",
        items: ["CBC — In progress", "Lipid Profile — Awaiting processing", "Urine Analysis — Ready for review"],
    },
    "Report workflow": {
        heading: "Report workflow",
        description: "Illustrative report preparation and review.",
        items: ["REP-DEMO-001 — Draft", "REP-DEMO-002 — Awaiting review"],
    },
    Schedule: {
        heading: "My schedule",
        description: "Sample work schedule.",
        items: ["Morning shift — Demo", "Sample processing — Demo", "Report review — Demo"],
    },
    Patients: {
        heading: "Patient directory",
        description: "Synthetic patient records for demonstration only.",
        items: ["PAT-DEMO-001 — Demo Patient", "PAT-DEMO-002 — Demo Patient", "PAT-DEMO-003 — Demo Patient"],
    },
    "Staff management": {
        heading: "Staff management",
        description: "Synthetic staff records for demonstration only.",
        items: ["STF-DEMO-001 — Laboratory team", "STF-DEMO-002 — Reception team", "STF-DEMO-003 — Sample collection team"],
    },
    Bookings: {
        heading: "Booking management",
        description: "Sample booking records. These are not real appointments.",
        items: ["BK-DEMO-001 — Confirmed", "BK-DEMO-002 — Pending", "BK-DEMO-003 — Completed"],
    },
    "Diagnostic tests": {
        heading: "Diagnostic test catalogue",
        description: "Illustrative catalogue entries. Actual services must be configured and approved.",
        items: ["Complete Blood Count — Demo entry", "Lipid Profile — Demo entry", "Urine Analysis — Demo entry"],
    },
    Reports: {
        heading: "Reports management",
        description: "Sample report records. No patient report files are available.",
        items: ["REP-DEMO-001 — Draft", "REP-DEMO-002 — Review pending"],
    },
    Settings: {
        heading: "Platform settings",
        description: "Local demonstration preferences.",
        items: ["Theme preference — Managed by shared theme provider", "Data storage — Browser LocalStorage", "Backend — Not connected"],
    },
};

function formatDate() {
    return new Intl.DateTimeFormat("en", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date());
}

function StatCard({
    item,
    index,
    accent,
    soft,
}: {
    item: (typeof demoStats)[DemoRole][number];
    index: number;
    accent: string;
    soft: string;
}) {
    const Icon = item.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-shadow hover:shadow-xl"
        >
            <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-3xl opacity-50"
                style={{ background: soft }}
            />

            <div className="relative flex items-start justify-between">
                <div>
                    <p className="text-xs font-semibold text-[var(--muted)]">
                        {item.label}
                    </p>
                    <p className="mt-3 text-3xl font-black tracking-tight text-[var(--foreground)]">
                        {item.value}
                    </p>
                    <p className="mt-2 text-[10px] font-semibold text-[var(--muted)]">
                        {item.change}
                    </p>
                </div>

                <span
                    className="flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{ color: accent, background: soft }}
                >
                    <Icon size={20} />
                </span>
            </div>
        </motion.div>
    );
}

export function DashboardHome({ role }: DashboardProps) {
    const router = useRouter();
    const { theme, toggleTheme } = useTheme();

    const config = roleConfig[role];
    const BrandIcon = config.icon;

    const [session, setSession] = useState<DemoSession | null>(null);
    const [ready, setReady] = useState(false);
    const [mobileSidebar, setMobileSidebar] = useState(false);
    const [activeSection, setActiveSection] = useState("Overview");
    const [search, setSearch] = useState("");
    const [tasks, setTasks] = useState(initialTasks);
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    useEffect(() => {
        const currentSession = getDemoSession();

        if (!currentSession) {
            router.replace("/");
            setReady(true);
            return;
        }

        if (currentSession.role !== role) {
            router.replace(getDashboardPath(currentSession.role));
            setReady(true);
            return;
        }

        setSession(currentSession);
        setReady(true);
    }, [role, router]);

    useEffect(() => {
        const saved = localStorage.getItem(`nexalab-${role}-tasks`);
        if (saved) {
            try {
                setTasks(JSON.parse(saved));
            } catch {
                setTasks(initialTasks);
            }
        }
    }, [role]);

    const filteredNavigation = useMemo(
        () =>
            config.navigation.filter((item) =>
                item.label.toLowerCase().includes(search.toLowerCase())
            ),
        [config.navigation, search]
    );

    const handleLogout = () => {
        clearDemoSession();
        router.replace("/");
    };

    const toggleTask = (id: number) => {
        const updated = tasks.map((task) =>
            task.id === id ? { ...task, done: !task.done } : task
        );

        setTasks(updated);
        localStorage.setItem(`nexalab-${role}-tasks`, JSON.stringify(updated));
    };

    if (!ready || !session) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[var(--background)]">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[var(--border)]"
                    style={{ borderTopColor: config.accent }}
                >
                    <Activity size={20} style={{ color: config.accent }} />
                </motion.div>
            </main>
        );
    }

    const selectedContent = sectionContent[activeSection];

    return (
        <main
            className="min-h-screen bg-[var(--background)] text-[var(--foreground)]"
            style={{
                "--dashboard-accent": config.accent,
                "--dashboard-soft": config.soft,
            } as CSSProperties}
        >
            <div className="flex min-h-screen">
                {/* MOBILE SIDEBAR OVERLAY */}
                <AnimatePresence>
                    {mobileSidebar && (
                        <motion.button
                            aria-label="Close sidebar"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileSidebar(false)}
                            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                        />
                    )}
                </AnimatePresence>

                {/* SIDEBAR */}
                <motion.aside
                    initial={false}
                    animate={{
                        x: mobileSidebar ? 0 : undefined,
                    }}
                    className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${mobileSidebar ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <div className="flex h-[82px] items-center justify-between border-b border-[var(--border)] px-6">
                        <div className="flex items-center gap-3">
                            <span
                                className="flex h-10 w-10 items-center justify-center rounded-2xl"
                                style={{ color: config.accent, background: config.soft }}
                            >
                                <BrandIcon size={21} />
                            </span>
                            <div>
                                <p className="text-base font-black tracking-tight">NexaLab</p>
                                <p className="text-[9px] font-bold tracking-[.2em] text-[var(--muted)]">
                                    {role.toUpperCase()} PORTAL
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setMobileSidebar(false)}
                            className="rounded-full p-2 text-[var(--muted)] hover:bg-[var(--surface-2)] lg:hidden"
                            aria-label="Close menu"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <div className="px-5 pb-4 pt-6">
                        <div
                            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${config.gradient} p-4 text-white`}
                        >
                            <motion.div
                                animate={{ y: [0, -8, 0], x: [0, 5, 0] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="absolute -right-5 -top-8 h-24 w-24 rounded-full border border-white/10 bg-white/5"
                            />
                            <p className="relative text-[10px] font-bold uppercase tracking-[.16em] text-white/60">
                                Workspace
                            </p>
                            <p className="relative mt-2 text-sm font-black">
                                {config.title}
                            </p>
                            <p className="relative mt-1 text-[10px] leading-relaxed text-white/60">
                                {config.subtitle}
                            </p>
                        </div>
                    </div>

                    <div className="px-5 pb-2">
                        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                            <Search size={15} className="text-[var(--muted)]" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Find a section..."
                                className="h-10 min-w-0 flex-1 bg-transparent text-xs text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
                            />
                        </div>
                    </div>

                    <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-3">
                        <p className="mb-3 px-3 text-[9px] font-black uppercase tracking-[.2em] text-[var(--muted)]">
                            Main menu
                        </p>

                        {filteredNavigation.map((item) => {
                            const Icon = item.icon;
                            const active = activeSection === item.label;

                            return (
                                <button
                                    key={item.label}
                                    onClick={() => {
                                        setActiveSection(item.label);
                                        setMobileSidebar(false);
                                    }}
                                    className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-bold transition-all duration-200 ${active
                                        ? "bg-[var(--dashboard-soft)]"
                                        : "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
                                        }`}
                                    style={active ? { color: config.accent } : undefined}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId={`sidebar-active-${role}`}
                                            className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full"
                                            style={{ background: config.accent }}
                                        />
                                    )}
                                    <Icon size={17} />
                                    {item.label}
                                    {active && (
                                        <span
                                            className="ml-auto h-1.5 w-1.5 rounded-full"
                                            style={{ background: config.accent }}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </nav>

                    <div className="border-t border-[var(--border)] p-4">
                        <Link
                            href="/"
                            className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
                        >
                            <ArrowUpRight size={16} />
                            Visit public website
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs font-bold text-red-400 transition hover:bg-red-500/10"
                        >
                            <LogOut size={16} />
                            Sign out
                        </button>
                    </div>
                </motion.aside>

                {/* MAIN CONTENT */}
                <section className="min-w-0 flex-1">
                    {/* TOPBAR */}
                    <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/85 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
                        <div className="flex min-w-0 items-center gap-3">
                            <button
                                onClick={() => setMobileSidebar(true)}
                                aria-label="Open navigation"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--foreground)] lg:hidden"
                            >
                                <Menu size={19} />
                            </button>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-black sm:text-base">
                                    {activeSection === "Overview"
                                        ? `Welcome, ${session.name}`
                                        : activeSection}
                                </p>
                                <p className="hidden text-[10px] text-[var(--muted)] sm:block">
                                    {formatDate()}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3">
                            <button
                                onClick={toggleTheme}
                                aria-label="Toggle theme"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition hover:border-[var(--dashboard-accent)]"
                            >
                                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                            </button>

                            <div className="relative">
                                <button
                                    onClick={() => setNotificationsOpen((value) => !value)}
                                    aria-label="Notifications"
                                    className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition hover:border-[var(--dashboard-accent)]"
                                >
                                    <Bell size={17} />
                                    <span
                                        className="absolute right-2 top-2 h-2 w-2 rounded-full"
                                        style={{ background: config.accent }}
                                    />
                                </button>

                                <AnimatePresence>
                                    {notificationsOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 8 }}
                                            className="absolute right-0 top-12 z-50 w-[270px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-2xl"
                                        >
                                            <p className="text-xs font-black">Notifications</p>
                                            <p className="mt-3 text-xs text-[var(--muted)]">
                                                This is a demonstration notification panel. No live
                                                notifications are connected.
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className="hidden items-center gap-2 border-l border-[var(--border)] pl-3 sm:flex">
                                <span
                                    className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-black"
                                    style={{
                                        color: config.accent,
                                        background: config.soft,
                                    }}
                                >
                                    {session.name.slice(0, 1)}
                                </span>
                                <div className="hidden min-w-0 md:block">
                                    <p className="max-w-[130px] truncate text-[11px] font-black">
                                        {session.name}
                                    </p>
                                    <p className="text-[9px] capitalize text-[var(--muted)]">
                                        {role} demo account
                                    </p>
                                </div>
                                <ChevronDown size={14} className="text-[var(--muted)]" />
                            </div>
                        </div>
                    </header>

                    {/* PAGE BODY */}
                    <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeSection}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.22 }}
                            >
                                {activeSection === "Overview" ? (
                                    <>
                                        {/* WELCOME BANNER */}
                                        <div
                                            className={`relative mb-7 overflow-hidden rounded-[28px] bg-gradient-to-br ${config.gradient} p-6 text-white sm:p-8`}
                                        >
                                            <motion.div
                                                animate={{
                                                    y: [0, -15, 0],
                                                    rotate: [0, 8, 0],
                                                }}
                                                transition={{ duration: 7, repeat: Infinity }}
                                                className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/10 bg-white/5"
                                            />
                                            <motion.div
                                                animate={{ x: [0, 12, 0], y: [0, 8, 0] }}
                                                transition={{ duration: 6, repeat: Infinity }}
                                                className="absolute bottom-[-65px] right-[24%] h-36 w-36 rounded-full bg-white/5 blur-xl"
                                            />

                                            <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                                                <div className="max-w-xl">
                                                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.15em] text-white/80">
                                                        <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: config.accent }} />
                                                        Demo workspace active
                                                    </div>

                                                    <h1 className="text-2xl font-black leading-tight sm:text-3xl lg:text-4xl">
                                                        {role === "patient"
                                                            ? "Your health journey, all in one place."
                                                            : role === "staff"
                                                                ? "Your laboratory work, organised."
                                                                : "Your diagnostic centre, at a glance."}
                                                    </h1>

                                                    <p className="mt-3 max-w-lg text-xs leading-relaxed text-white/65 sm:text-sm">
                                                        {role === "patient"
                                                            ? "Explore your sample appointments, reports and test history in this local preview."
                                                            : role === "staff"
                                                                ? "Review sample assignments, processing activities and report workflows in this local preview."
                                                                : "Review illustrative centre activity, users and diagnostic operations in this local preview."}
                                                    </p>
                                                </div>

                                                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-[28px] border border-white/15 bg-white/10 sm:h-32 sm:w-32 sm:self-center">
                                                    <motion.div
                                                        animate={{ y: [0, -8, 0] }}
                                                        transition={{ duration: 3.5, repeat: Infinity }}
                                                    >
                                                        <BrandIcon size={48} strokeWidth={1.4} />
                                                    </motion.div>
                                                    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#16272C] shadow-lg">
                                                        <Activity size={16} />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* STAT CARDS */}
                                        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                            {demoStats[role].map((item, index) => (
                                                <StatCard
                                                    key={item.label}
                                                    item={item}
                                                    index={index}
                                                    accent={config.accent}
                                                    soft={config.soft}
                                                />
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.45fr_1fr]">
                                            {/* ACTIVITY */}
                                            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                                                <div className="mb-6 flex items-center justify-between">
                                                    <div>
                                                        <h2 className="text-base font-black">Recent activity</h2>
                                                        <p className="mt-1 text-[10px] text-[var(--muted)]">
                                                            Illustrative demo activity
                                                        </p>
                                                    </div>
                                                    <span
                                                        className="rounded-full px-3 py-1.5 text-[9px] font-bold"
                                                        style={{
                                                            background: config.soft,
                                                            color: config.accent,
                                                        }}
                                                    >
                                                        DEMO DATA
                                                    </span>
                                                </div>

                                                <div className="space-y-5">
                                                    {activityItems.map((item, index) => {
                                                        const Icon = item.icon;
                                                        return (
                                                            <motion.div
                                                                key={item.title}
                                                                initial={{ opacity: 0, x: -8 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                transition={{ delay: index * 0.08 }}
                                                                className="flex items-center gap-3"
                                                            >
                                                                <span
                                                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                                                                    style={{
                                                                        color: config.accent,
                                                                        background: config.soft,
                                                                    }}
                                                                >
                                                                    <Icon size={17} />
                                                                </span>
                                                                <div className="min-w-0 flex-1">
                                                                    <p className="truncate text-xs font-bold">
                                                                        {item.title}
                                                                    </p>
                                                                    <p className="mt-1 text-[10px] text-[var(--muted)]">
                                                                        {item.description}
                                                                    </p>
                                                                </div>
                                                                <span className="shrink-0 text-[9px] text-[var(--muted)]">
                                                                    {item.time}
                                                                </span>
                                                            </motion.div>
                                                        );
                                                    })}
                                                </div>
                                            </div>

                                            {/* TASK LIST */}
                                            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                                                <div className="mb-5">
                                                    <h2 className="text-base font-black">My checklist</h2>
                                                    <p className="mt-1 text-[10px] text-[var(--muted)]">
                                                        Interactive local demo tasks
                                                    </p>
                                                </div>

                                                <div className="space-y-3">
                                                    {tasks.map((task) => (
                                                        <button
                                                            key={task.id}
                                                            onClick={() => toggleTask(task.id)}
                                                            className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] p-3 text-left transition hover:bg-[var(--surface-2)]"
                                                        >
                                                            <span
                                                                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border"
                                                                style={{
                                                                    borderColor: task.done
                                                                        ? config.accent
                                                                        : "var(--border)",
                                                                    background: task.done
                                                                        ? config.accent
                                                                        : "transparent",
                                                                    color: "#082A2B",
                                                                }}
                                                            >
                                                                {task.done && <CheckCircle2 size={14} />}
                                                            </span>
                                                            <span
                                                                className={`text-[11px] font-semibold ${task.done
                                                                    ? "text-[var(--muted)] line-through"
                                                                    : "text-[var(--foreground)]"
                                                                    }`}
                                                            >
                                                                {task.title}
                                                            </span>
                                                        </button>
                                                    ))}
                                                </div>

                                                <p className="mt-4 text-[9px] text-[var(--muted)]">
                                                    {tasks.filter((task) => task.done).length} of{" "}
                                                    {tasks.length} tasks completed
                                                </p>

                                                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--surface-2)]">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{
                                                            width: `${(tasks.filter((task) => task.done).length / tasks.length) * 100}%`,
                                                        }}
                                                        className="h-full rounded-full"
                                                        style={{ background: config.accent }}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* DISCLAIMER */}
                                        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                                            <Activity
                                                size={17}
                                                className="mt-0.5 shrink-0"
                                                style={{ color: config.accent }}
                                            />
                                            <p className="text-[10px] leading-relaxed text-[var(--muted)]">
                                                Demonstration environment: all names, counts,
                                                activities and records shown here are synthetic sample
                                                data. This dashboard is not connected to a real
                                                diagnostic centre or patient record system.
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
                                        <div
                                            className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
                                            style={{
                                                background: config.soft,
                                                color: config.accent,
                                            }}
                                        >
                                            <BrandIcon size={26} />
                                        </div>

                                        <p
                                            className="text-[10px] font-black uppercase tracking-[.2em]"
                                            style={{ color: config.accent }}
                                        >
                                            {role} workspace
                                        </p>

                                        <h1 className="mt-2 text-2xl font-black">
                                            {selectedContent?.heading || activeSection}
                                        </h1>

                                        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
                                            {selectedContent?.description ||
                                                "This section is part of the local demonstration."}
                                        </p>

                                        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                                            {(selectedContent?.items || [
                                                "Demo information",
                                                "Sample workflow",
                                                "Local preview",
                                            ]).map((item, index) => (
                                                <motion.div
                                                    key={item}
                                                    initial={{ opacity: 0, y: 12 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: index * 0.07 }}
                                                    whileHover={{ y: -3 }}
                                                    className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5"
                                                >
                                                    <div
                                                        className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl"
                                                        style={{
                                                            color: config.accent,
                                                            background: config.soft,
                                                        }}
                                                    >
                                                        <ClipboardList size={17} />
                                                    </div>
                                                    <p className="text-xs font-bold leading-relaxed">
                                                        {item}
                                                    </p>
                                                    <p className="mt-2 text-[9px] text-[var(--muted)]">
                                                        Local demo record
                                                    </p>
                                                </motion.div>
                                            ))}
                                        </div>

                                        <div className="mt-7 rounded-2xl border border-dashed border-[var(--border)] p-5">
                                            <p className="text-xs font-bold">Preview limitation</p>
                                            <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                                                This section currently displays sample information.
                                                No real records are fetched, created or updated.
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => setActiveSection("Overview")}
                                            className="mt-6 rounded-xl px-5 py-3 text-xs font-black text-[#082A2B]"
                                            style={{ background: config.accent }}
                                        >
                                            Back to overview
                                        </button>
                                    </section>
                                )}
                            </motion.div>
                        </AnimatePresence>

                        <footer className="mt-9 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-5 text-[9px] text-[var(--muted)] sm:flex-row">
                            <p>© {new Date().getFullYear()} NexaLab Diagnostics — Demo Platform</p>
                            <p>Local preview · No live patient data</p>
                        </footer>
                    </div>
                </section>
            </div>
        </main>
    );
}
