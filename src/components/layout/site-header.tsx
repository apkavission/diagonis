
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Dna,
  Eye,
  EyeOff,
  FlaskConical,
  LockKeyhole,
  LogIn,
  Mail,
  Menu,
  Microscope,
  Moon,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  UserRound,
  X,
} from "lucide-react";

import { AnimatePresence, motion } from "motion/react";

import { useTheme } from "@/components/providers/theme-provider";
import { AnimatedButton } from "@/components/ui/animated-button";

import {
  getDashboardPath,
  loginDemoUserAuto,
  registerDemoUser,
} from "@/lib/demo-auth";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/tests", label: "Tests" },
  { href: "/packages", label: "Packages" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/team", label: "Our team" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

type AuthMode = "login" | "register";

const floatingParticles = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 9) % 100}%`,
  top: `${(index * 53 + 13) % 100}%`,
  size: index % 5 === 0 ? 6 : index % 3 === 0 ? 4 : 3,
  duration: 4 + (index % 7),
  delay: index * 0.13,
  distance: 20 + (index % 5) * 10,
}));

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const openAuth = (mode: AuthMode = "login") => {
    setAuthMode(mode);
    setAuthError("");
    setMobileOpen(false);
    setAuthOpen(true);
  };

  const closeAuth = () => {
    setAuthOpen(false);
    setAuthError("");
    setAuthLoading(false);
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleAuthSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    try {
      if (authMode === "register") {
        if (password !== confirmPassword) {
          setAuthError("Your passwords do not match.");
          setAuthLoading(false);
          return;
        }

        const result = registerDemoUser({
          name,
          email,
          password,
          role: "patient",
        });

        if (!result.success) {
          setAuthError(result.message);
          setAuthLoading(false);
          return;
        }

        const destination = getDashboardPath(result.user.role);
        closeAuth();
        router.push(destination);
        return;
      }

      // Role is detected from the saved account.
      const result = loginDemoUserAuto(email, password);

      if (!result.success) {
        setAuthError(result.message);
        setAuthLoading(false);
        return;
      }

      const destination = getDashboardPath(result.user.role);
      closeAuth();
      router.push(destination);
    } catch {
      setAuthError("Something went wrong. Please try again.");
      setAuthLoading(false);
    }
  };

  const switchAuthMode = () => {
    setAuthMode((current) => (current === "login" ? "register" : "login"));
    setAuthError("");
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title="Toggle theme"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--aqua)] hover:text-[var(--aqua)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
          transition={{ duration: 0.2 }}
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="container-wide pt-5">
          <div className="glass-panel flex h-[76px] items-center justify-between rounded-full px-4 sm:px-6">
            {/* Brand */}
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-3"
              aria-label="NexaLab home"
            >
              <motion.span
                whileHover={{ rotate: 8, scale: 1.08 }}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#00b8a9] text-[#062333] shadow-[0_5px_24px_rgba(0,184,169,.25)]"
              >
                <Activity size={22} strokeWidth={2.6} />
              </motion.span>

              <span className="leading-tight">
                <span className="block text-[17px] font-black tracking-tight text-[var(--foreground)]">
                  NexaLab
                </span>
                <span className="block text-[9px] font-bold tracking-[.22em] text-[var(--muted)]">
                  DIAGNOSTICS
                </span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 xl:flex">
              {links.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-3 py-2 text-[11px] font-bold transition-all duration-300 ${active
                        ? "bg-[var(--surface-2)] text-[var(--aqua)]"
                        : "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
                      }`}
                  >
                    {link.label}

                    {active && (
                      <motion.span
                        layoutId="header-active-indicator"
                        className="absolute -bottom-[3px] left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-[var(--aqua)]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-2 xl:flex">
              {themeButton}

              <button
                type="button"
                onClick={() => openAuth("login")}
                className="flex h-10 items-center gap-2 rounded-full border border-[var(--border)] px-4 text-xs font-bold text-[var(--foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--aqua)] hover:text-[var(--aqua)]"
              >
                <LogIn size={15} />
                Login
              </button>

              <AnimatedButton href="/book-test" className="min-h-11 px-5">
                Book a test
              </AnimatedButton>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 xl:hidden">
              {themeButton}

              <button
                type="button"
                onClick={() => setMobileOpen((value) => !value)}
                aria-label="Toggle navigation"
                aria-expanded={mobileOpen}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--foreground)] transition hover:text-[var(--aqua)]"
              >
                {mobileOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="glass-panel mt-3 max-h-[75vh] overflow-y-auto rounded-3xl p-4 xl:hidden"
              >
                {links.map((link, index) => {
                  const active = isActive(link.href);

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.035 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`mb-1 flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${active
                            ? "bg-[var(--surface-2)] text-[var(--aqua)]"
                            : "text-[var(--foreground)] hover:bg-[var(--surface-2)]"
                          }`}
                      >
                        {link.label}

                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[var(--aqua)]" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                <Link
                  href="/patient-information"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 block rounded-xl px-4 py-3 text-sm font-semibold text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--aqua)]"
                >
                  Patient information
                </Link>

                <button
                  type="button"
                  onClick={() => openAuth("login")}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-bold text-[var(--foreground)] transition hover:border-[var(--aqua)] hover:text-[var(--aqua)]"
                >
                  <LogIn size={17} />
                  Login / Register
                </button>

                <Link
                  href="/book-test"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 flex items-center justify-between rounded-xl bg-[#00b8a9] px-4 py-3 text-sm font-bold text-[#062333]"
                >
                  Book a test <ArrowUpRight size={17} />
                </Link>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* ================= AUTH MODAL ================= */}
      <AnimatePresence>
        {authOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#020C12]/85 p-3 backdrop-blur-xl sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeAuth();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 240, damping: 25 }}
              className="relative my-auto grid w-full max-w-[1120px] overflow-hidden rounded-[28px] border border-white/10 bg-[var(--background)] shadow-[0_35px_120px_rgba(0,0,0,.5)] lg:min-h-[680px] lg:grid-cols-[1fr_1fr]"
            >
              {/* ================= LEFT VISUAL PANEL ================= */}
              <div className="relative hidden min-h-[680px] overflow-hidden bg-[#071E29] lg:block">
                {/* Full HD Background Image */}
                <motion.div
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1.16 }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1920&q=95')",
                  }}
                />

                {/* Image overlays */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#061E2B]/90 via-[#062C38]/65 to-[#03131D]/95" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020C15]/75 via-transparent to-[#041B27]/20" />

                {/* Animated glow 1 */}
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.48, 0.2],
                    x: [0, 25, 0],
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                  className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#00D5BD]/30 blur-[90px]"
                />

                {/* Animated glow 2 */}
                <motion.div
                  animate={{
                    scale: [1, 1.35, 1],
                    opacity: [0.1, 0.38, 0.1],
                    y: [0, -20, 0],
                  }}
                  transition={{ duration: 9, repeat: Infinity }}
                  className="absolute -bottom-20 -right-24 h-96 w-96 rounded-full bg-[#559AFF]/30 blur-[100px]"
                />

                {/* Additional ambient glow */}
                <motion.div
                  animate={{
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.05, 0.2, 0.05],
                  }}
                  transition={{ duration: 10, repeat: Infinity }}
                  className="absolute left-[35%] top-[20%] h-72 w-72 rounded-full bg-[#7C83FF]/20 blur-[100px]"
                />

                {/* Floating particles */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  {floatingParticles.map((particle) => (
                    <motion.span
                      key={particle.id}
                      className="absolute rounded-full bg-[#8AF1E0]"
                      style={{
                        left: particle.left,
                        top: particle.top,
                        width: particle.size,
                        height: particle.size,
                      }}
                      animate={{
                        y: [0, -particle.distance, 0],
                        x: [0, particle.id % 2 === 0 ? 16 : -16, 0],
                        opacity: [0.12, 0.8, 0.12],
                        scale: [0.7, 1.4, 0.7],
                      }}
                      transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        delay: particle.delay,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>

                {/* Orbit rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute left-1/2 top-[43%] h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
                />

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute left-1/2 top-[43%] h-[285px] w-[285px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
                />

                <motion.div
                  animate={{
                    scale: [0.9, 1.12, 0.9],
                    opacity: [0.15, 0.4, 0.15],
                  }}
                  transition={{ duration: 7, repeat: Infinity }}
                  className="absolute left-1/2 top-[43%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#70E9D7]/30 shadow-[0_0_80px_rgba(0,197,178,0.15)]"
                />

                {/* Floating medical icon 1 */}
                <motion.div
                  animate={{
                    y: [0, -22, 0],
                    rotate: [0, 7, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute right-12 top-24 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#75E7D3] shadow-2xl backdrop-blur-xl"
                >
                  <Activity size={30} />
                </motion.div>

                {/* Floating medical icon 2 */}
                <motion.div
                  animate={{
                    y: [0, 17, 0],
                    rotate: [0, -9, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-48 left-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#8CB9FF] shadow-2xl backdrop-blur-xl"
                >
                  <Dna size={27} />
                </motion.div>

                {/* Floating medical icon 3 */}
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 8, 0],
                  }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-28 right-14 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#F2C879] shadow-2xl backdrop-blur-xl"
                >
                  <FlaskConical size={26} />
                </motion.div>

                {/* Floating medical icon 4 */}
                <motion.div
                  animate={{
                    y: [0, 13, 0],
                    x: [0, 8, 0],
                    rotate: [0, -8, 0],
                  }}
                  transition={{ duration: 7, repeat: Infinity }}
                  className="absolute left-1/2 top-[38%] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 backdrop-blur-lg"
                >
                  <Stethoscope size={22} />
                </motion.div>

                {/* Floating medical icon 5 */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    x: [0, 10, 0],
                    rotate: [0, 10, 0],
                  }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="absolute left-12 top-[23%] flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#8AF1E0] shadow-2xl backdrop-blur-xl"
                >
                  <Microscope size={23} />
                </motion.div>

                {/* Floating medical icon 6 */}
                <motion.div
                  animate={{
                    y: [0, 19, 0],
                    rotate: [0, -12, 0],
                    scale: [1, 1.08, 1],
                  }}
                  transition={{ duration: 7, repeat: Infinity }}
                  className="absolute right-24 top-[54%] flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#F2C879] shadow-2xl backdrop-blur-xl"
                >
                  <Dna size={22} />
                </motion.div>

                {/* Floating information card */}
                <motion.div
                  animate={{
                    y: [0, -12, 0],
                    rotate: [0, 1.5, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute right-7 top-[34%] z-10 hidden w-[165px] rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-2xl xl:block"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-white/60">
                      NexaLab
                    </span>
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#63E6C8]" />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#63E6C8]/15 text-[#63E6C8]">
                      <FlaskConical size={16} />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold text-white">
                        Lab workspace
                      </p>
                      <p className="mt-0.5 text-[8px] text-white/50">
                        Connected experience
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{
                        width: ["35%", "85%", "55%", "90%"],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-[#00C5B2] to-[#75C9FF]"
                    />
                  </div>
                </motion.div>

                {/* Left panel content */}
                <div className="relative z-10 flex h-full min-h-[680px] flex-col justify-between p-10 text-white">
                  <Link href="/" className="flex items-center gap-3">
                    <motion.span
                      whileHover={{ rotate: 10, scale: 1.08 }}
                      className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00C5B2] text-[#062333] shadow-[0_0_30px_rgba(0,197,178,.3)]"
                    >
                      <Activity size={24} strokeWidth={2.6} />
                    </motion.span>

                    <span>
                      <span className="block text-lg font-black">
                        NexaLab
                      </span>
                      <span className="block text-[9px] font-bold tracking-[.25em] text-white/55">
                        DIAGNOSTICS
                      </span>
                    </span>
                  </Link>

                  <div className="relative z-10 max-w-[390px]">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#5FE3CE]/25 bg-[#5FE3CE]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#8AF1E0]"
                    >
                      <span className="h-2 w-2 animate-pulse rounded-full bg-[#5FE3CE]" />
                      Your health, connected
                    </motion.div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={authMode}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h2 className="text-4xl font-black leading-[1.12] tracking-tight">
                          {authMode === "login"
                            ? "Better care starts with being connected."
                            : "Create your space for better healthcare."}
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-white/65">
                          {authMode === "login"
                            ? "Access your dashboard, stay updated with your diagnostic journey and keep everything organised in one place."
                            : "Create your NexaLab patient account and explore your personal healthcare dashboard."}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-8 space-y-4">
                      {[
                        "Organised diagnostic information",
                        "Simple appointment experience",
                        "A personal patient workspace",
                      ].map((item, index) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.35 + index * 0.1 }}
                          className="flex items-center gap-3 text-xs font-semibold text-white/80"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00C5B2]/15 text-[#6DE8D5]">
                            <CheckCircle2 size={14} />
                          </span>
                          {item}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/15 pt-5 text-[9px] font-semibold tracking-wide text-white/40">
                    <span>© {new Date().getFullYear()} NexaLab Diagnostics</span>
                    <span>DEMO EXPERIENCE</span>
                  </div>
                </div>
              </div>

              {/* ================= RIGHT FORM PANEL ================= */}
              <div className="relative flex min-h-[620px] flex-col justify-center overflow-y-auto bg-[var(--background)] p-6 sm:p-10 lg:min-h-[680px] lg:p-12">
                {/* Close */}
                <button
                  type="button"
                  onClick={closeAuth}
                  aria-label="Close authentication"
                  className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-red-400 hover:text-red-400"
                >
                  <X size={18} />
                </button>

                {/* Mobile brand */}
                <div className="mb-8 flex items-center gap-3 lg:hidden">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00b8a9] text-[#062333]">
                    <Activity size={22} />
                  </span>

                  <span>
                    <span className="block font-black text-[var(--foreground)]">
                      NexaLab
                    </span>
                    <span className="block text-[9px] font-bold tracking-[.2em] text-[var(--muted)]">
                      DIAGNOSTICS
                    </span>
                  </span>
                </div>

                <div className="mx-auto w-full max-w-[410px]">
                  {/* Form heading */}
                  <div className="mb-7">
                    <p className="mb-2 text-[10px] font-black uppercase tracking-[.22em] text-[var(--aqua)]">
                      {authMode === "login" ? "Your account" : "Get started"}
                    </p>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={authMode}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        <h2 className="text-3xl font-black tracking-tight text-[var(--foreground)]">
                          {authMode === "login"
                            ? "Welcome back"
                            : "Create account"}
                        </h2>

                        <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                          {authMode === "login"
                            ? "Enter your details to access your account."
                            : "Register with your details to explore the patient dashboard."}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Authentication form */}
                  <form onSubmit={handleAuthSubmit} className="space-y-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={authMode}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        {/* Full name */}
                        {authMode === "register" && (
                          <div>
                            <label
                              htmlFor="auth-name"
                              className="mb-2 block text-[10px] font-bold text-[var(--muted)]"
                            >
                              Full name
                            </label>

                            <div className="flex h-12 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 transition focus-within:border-[var(--aqua)]">
                              <UserRound
                                size={16}
                                className="text-[var(--muted)]"
                              />

                              <input
                                id="auth-name"
                                type="text"
                                value={name}
                                onChange={(event) =>
                                  setName(event.target.value)
                                }
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                                minLength={2}
                                className="h-full min-w-0 flex-1 bg-transparent text-xs text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
                              />
                            </div>
                          </div>
                        )}

                        {/* Email */}
                        <div>
                          <label
                            htmlFor="auth-email"
                            className="mb-2 block text-[10px] font-bold text-[var(--muted)]"
                          >
                            Email address
                          </label>

                          <div className="flex h-12 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 transition focus-within:border-[var(--aqua)]">
                            <Mail
                              size={16}
                              className="text-[var(--muted)]"
                            />

                            <input
                              id="auth-email"
                              type="email"
                              value={email}
                              onChange={(event) => setEmail(event.target.value)}
                              placeholder="you@example.com"
                              autoComplete="email"
                              required
                              className="h-full min-w-0 flex-1 bg-transparent text-xs text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
                            />
                          </div>
                        </div>

                        {/* Password */}
                        <div>
                          <label
                            htmlFor="auth-password"
                            className="mb-2 block text-[10px] font-bold text-[var(--muted)]"
                          >
                            Password
                          </label>

                          <div className="flex h-12 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 transition focus-within:border-[var(--aqua)]">
                            <LockKeyhole
                              size={16}
                              className="text-[var(--muted)]"
                            />

                            <input
                              id="auth-password"
                              type={showPassword ? "text" : "password"}
                              value={password}
                              onChange={(event) =>
                                setPassword(event.target.value)
                              }
                              placeholder="Enter your password"
                              autoComplete={
                                authMode === "login"
                                  ? "current-password"
                                  : "new-password"
                              }
                              required
                              minLength={8}
                              className="h-full min-w-0 flex-1 bg-transparent text-xs text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
                            />

                            <button
                              type="button"
                              onClick={() =>
                                setShowPassword((value) => !value)
                              }
                              aria-label="Toggle password visibility"
                              className="text-[var(--muted)] transition hover:text-[var(--foreground)]"
                            >
                              {showPassword ? (
                                <EyeOff size={16} />
                              ) : (
                                <Eye size={16} />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Confirm password */}
                        {authMode === "register" && (
                          <div>
                            <label
                              htmlFor="auth-confirm-password"
                              className="mb-2 block text-[10px] font-bold text-[var(--muted)]"
                            >
                              Confirm password
                            </label>

                            <div className="flex h-12 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 transition focus-within:border-[var(--aqua)]">
                              <ShieldCheck
                                size={16}
                                className="text-[var(--muted)]"
                              />

                              <input
                                id="auth-confirm-password"
                                type={
                                  showConfirmPassword ? "text" : "password"
                                }
                                value={confirmPassword}
                                onChange={(event) =>
                                  setConfirmPassword(event.target.value)
                                }
                                placeholder="Confirm your password"
                                autoComplete="new-password"
                                required
                                className="h-full min-w-0 flex-1 bg-transparent text-xs text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
                              />

                              <button
                                type="button"
                                onClick={() =>
                                  setShowConfirmPassword((value) => !value)
                                }
                                aria-label="Toggle confirm password visibility"
                                className="text-[var(--muted)] transition hover:text-[var(--foreground)]"
                              >
                                {showConfirmPassword ? (
                                  <EyeOff size={16} />
                                ) : (
                                  <Eye size={16} />
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Error */}
                    <AnimatePresence>
                      {authError && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, y: -5 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <p
                            role="alert"
                            className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-[11px] font-semibold text-red-400"
                          >
                            {authError}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={authLoading}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#00b8a9] px-5 text-xs font-black text-[#062333] shadow-[0_8px_25px_rgba(0,184,169,.18)] transition hover:bg-[#22cfbf] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {authLoading
                        ? "Please wait..."
                        : authMode === "login"
                          ? "Login to dashboard"
                          : "Create my account"}

                      {!authLoading && <ArrowRight size={17} />}
                    </motion.button>
                  </form>

                  {/* Switch login/register */}
                  <div className="mt-6 text-center">
                    <p className="text-xs text-[var(--muted)]">
                      {authMode === "login"
                        ? "Don't have an account?"
                        : "Already have an account?"}{" "}
                      <button
                        type="button"
                        onClick={switchAuthMode}
                        className="font-black text-[var(--aqua)] transition hover:underline"
                      >
                        {authMode === "login" ? "Register now" : "Login"}
                      </button>
                    </p>
                  </div>

                  {/* Demo notice - no credentials displayed */}
                  <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--aqua)]">
                      <Sparkles size={16} />
                    </span>

                    <p className="text-[10px] leading-relaxed text-[var(--muted)]">
                      This is a local demonstration experience. Account
                      information is stored in this browser only. No real
                      authentication service is connected.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
