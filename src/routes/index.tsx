import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Zap,
  Activity,
  Dumbbell,
  Leaf,
  LayoutGrid,
  X,
  Play,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  Scan,
  Footprints,
  Circle,
  MoveVertical,
  Repeat,
  FlaskConical,
  LineChart,
  Target,
  Trophy,
  Menu,
  Sun,
  Moon,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { programData, exerciseData, type Program } from "@/data/programs";
import heroImg from "@/assets/hero-athlete.jpg";
import scienceImg from "@/assets/science-bench.jpg";
import cardBackImg from "@/assets/card-back.jpg";
import { useTheme } from "@/lib/theme";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LKBOORIA — Elite Workout Programs" },
      {
        name: "description",
        content:
          "Science-based workout programs engineered for maximum muscle growth, strength, and recovery. 11+ elite programs from 3 to 6 days per week.",
      },
      { property: "og:title", content: "LKBOORIA — Elite Workout Programs" },
      {
        property: "og:description",
        content: "Science-based programming for elite hypertrophy and strength.",
      },
    ],
  }),
  component: Index,
});

const dayIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ArrowUp, ArrowDown, ArrowLeft, Scan, Footprints, Circle, MoveVertical, Repeat, Dumbbell,
};

function DayIcon({ name, className }: { name: string; className?: string }) {
  const Icon = dayIconMap[name] ?? Dumbbell;
  return <Icon className={className} />;
}

const DAYS_TABS = [3, 4, 5, 6];

function Index() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<Program | null>(null);
  const programs = programData[tab];

  const modalStats = useMemo(() => {
    if (!open) return null;
    const days = exerciseData[open.exerciseKey] ?? [];
    const total = days.reduce((s, d) => s + d.exercises.length, 0);
    return { total, freq: `${DAYS_TABS[tab] - 1}-${DAYS_TABS[tab] + 1}×` };
  }, [open, tab]);

  useEffect(() => {
    const revealEls = () => {
      for (const el of document.querySelectorAll(".reveal:not(.revealed)")) {
        el.classList.add("revealed");
      }
    };
    const els = document.querySelectorAll(".reveal");
    if (!els.length) { revealEls(); return; }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    for (const el of els) observer.observe(el);
    const fallback = setTimeout(revealEls, 4000);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient red glows */}
      <div className="ambient-glow amb-pulse pointer-events-none fixed -top-[25vh] left-1/2 z-0 h-[70vh] w-[90vw] -translate-x-1/2" />
      <div className="ambient-glow pointer-events-none fixed -right-[5vw] -bottom-[15vh] z-0 h-[60vh] w-[60vw] opacity-80" />
      <div className="ambient-glow pointer-events-none fixed -left-[10vw] top-[40vh] z-0 h-[50vh] w-[50vw] opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <Nav />
        <Hero />
        <StatsBar />
        <ProgramSection
          tab={tab}
          setTab={setTab}
          programs={programs}
          onOpen={setOpen}
        />
        <ScienceSection />
        <CTABanner />
        <Footer />
      </div>

      <ExerciseModal
        program={open}
        onClose={() => setOpen(null)}
        stats={modalStats}
      />
    </div>
  );
}

/* ─────────────── NAV ─────────────── */
function Nav() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="fade-up grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-8 sm:flex sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <div className="text-display text-4xl font-bold tracking-[0.08em]">
          LKB<span className="text-[color:var(--red)]">OO</span>RIA
        </div>
        <span className="text-eyebrow hidden rounded-md border border-[color:var(--red)]/30 bg-[color:var(--red)]/8 px-3 py-1.5 text-[10px] text-[color:var(--red2)] sm:inline-block">
          Elite Training
        </span>
      </div>
      <nav className="hidden items-center gap-8 md:flex">
        <button
          onClick={toggleTheme}
          className="text-eyebrow inline-flex items-center gap-2 rounded-md border border-border bg-surface-2 px-3 py-2 text-xs text-muted-foreground transition-all duration-300 hover:border-[color:var(--red)]/50 hover:text-foreground hover:shadow-sm hover:shadow-[color:var(--red)]/10"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        {["Programs", "Science", "About", "Blog"].map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="text-eyebrow relative text-xs text-muted-foreground transition-colors duration-300 hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[color:var(--red)] after:transition-all after:duration-300 hover:after:w-full"
          >
            {l}
          </a>
        ))}
        <a
          href="#programs"
          className="btn-premium group text-eyebrow inline-flex items-center gap-2 rounded-md px-5 py-3 text-xs text-white"
        >
          Explore Programs <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </nav>
      <button className="md:hidden" aria-label="Menu">
        <Menu className="h-6 w-6" />
      </button>
    </header>
  );
}

/* ─────────────── HERO ─────────────── */
function Hero() {
  return (
    <section className="relative grid items-center gap-8 pt-8 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:pt-14 lg:pb-20">
      <div className="fade-up relative z-10">
        <div className="text-eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-[color:var(--red)]/40 bg-[color:var(--red)]/10 px-4 py-1.5 text-[11px] text-[color:var(--red2)] shadow-sm shadow-[color:var(--red)]/15">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--red)] shadow-sm shadow-[color:var(--red)]" />
          Science-Based Programming
        </div>
        <h1 className="text-display text-[clamp(3.5rem,11vw,8rem)] font-bold leading-[0.85] text-foreground drop-shadow-lg">
          LKB<span className="text-[color:var(--red)]">OO</span>RIA
        </h1>
        <div className="text-display mt-3 text-[clamp(1.5rem,3.5vw,2.4rem)] font-bold tracking-[0.08em] text-[color:var(--red)] drop-shadow-[0_0_15px_color-mix(in_oklab,var(--red)_30%,transparent)]">
          Elite Workout Programs
        </div>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          Maximize muscle growth with evidence-based training systems designed around
          optimal frequency, recovery, and hypertrophy principles.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#programs"
            className="btn-premium text-eyebrow group inline-flex items-center gap-2 rounded-md px-7 py-3.5 text-xs text-white"
          >
            <Zap className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" /> Start Training
          </a>
          <a
            href="#programs"
            className="hover-lift group text-eyebrow inline-flex items-center gap-2 rounded-md border border-border bg-surface-2 px-7 py-3.5 text-xs hover:border-[color:var(--red)]/50 hover:bg-[color:var(--red)]/8"
          >
            Explore Programs <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="relative">
        {/* Deep ambient glow behind athlete */}
        <div className="hero-glow glow-pulse pointer-events-none absolute -inset-8 rounded-full opacity-60 blur-3xl" />
        {/* Red rim light */}
        <div className="rim-light pointer-events-none absolute -inset-[3px] z-10 rounded-2xl" />
        <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-surface-1 shadow-2xl shadow-black/50">
          <img
            src={heroImg}
            alt="Elite athlete in dramatic red lighting"
            width={1024}
            height={1024}
            className="h-full w-full object-cover brightness-110 contrast-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-background/70" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_60px,color-mix(in_oklab,var(--red)_22%,transparent)_60px_64px)] opacity-40 mix-blend-screen" />
        </div>
      </div>
    </section>
  );
}

/* ─────────────── STATS BAR ─────────────── */
function StatsBar() {
  const stats = [
    { icon: LayoutGrid, value: "11+", label: "Programs" },
    { icon: Activity, value: "2×", label: "Weekly Frequency" },
    { icon: Dumbbell, value: "20+", label: "Sets / Muscle" },
    { icon: Leaf, value: "100%", label: "Natural" },
  ];
  return (
    <section className="reveal rounded-2xl border border-border/60 bg-surface-1/80 px-8 py-10 backdrop-blur-sm shadow-lg shadow-black/20">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="group text-center">
            <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl border border-[color:var(--red)]/30 bg-[color:var(--red)]/10 shadow-inner shadow-[color:var(--red)]/10 transition-all duration-300 group-hover:border-[color:var(--red)]/60 group-hover:shadow-md group-hover:shadow-[color:var(--red)]/15">
              <s.icon className="h-6 w-6 text-[color:var(--red)]" />
            </span>
            <div className="text-display text-5xl text-[color:var(--red)] drop-shadow-[0_0_12px_color-mix(in_oklab,var(--red)_25%,transparent)] sm:text-6xl">
              {s.value}
            </div>
            <div className="text-eyebrow mt-1.5 text-[11px] text-muted-foreground tracking-[0.25em]">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── PROGRAMS ─────────────── */
function ProgramSection({
  tab,
  setTab,
  programs,
  onOpen,
}: {
  tab: number;
  setTab: (n: number) => void;
  programs: Program[];
  onOpen: (p: Program) => void;
}) {
  return (
    <section id="programs" className="py-20">
      <div className="section-divider mb-10" />

      <div className="mb-10 flex items-center justify-center gap-4">
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-[color:var(--red)] to-transparent" />
        <h2 className="text-eyebrow text-sm text-muted-foreground tracking-[0.3em]">
          Choose Your Program
        </h2>
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-[color:var(--red)] to-transparent" />
      </div>

      {/* Tabs */}
      <div className="mb-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {DAYS_TABS.map((d, i) => {
          const active = i === tab;
          return (
            <button
              key={d}
              onClick={() => setTab(i)}
              className={`group rounded-xl border px-4 py-6 transition-all duration-500 ${
                active
                  ? "border-[color:var(--red)] bg-[color:var(--red)]/15 shadow-lg shadow-[color:var(--red)]/15"
                  : "border-border bg-surface-1 hover:border-[color:var(--red)]/40 hover:bg-[color:var(--red)]/5 hover:shadow-sm hover:shadow-[color:var(--red)]/8"
              }`}
            >
              <div
                className={`text-display text-4xl transition-all duration-500 ${
                  active
                    ? "text-white drop-shadow-[0_0_10px_color-mix(in_oklab,var(--red)_40%,transparent)]"
                    : "text-foreground/80 group-hover:text-foreground"
                }`}
              >
                {d}
              </div>
              <div className="text-eyebrow mt-1.5 text-[10px] text-muted-foreground tracking-[0.2em]">
                Days / Week
              </div>
              {active && (
                <div className="mx-auto mt-3 h-0.5 w-8 rounded-full bg-[color:var(--red)] shadow-sm shadow-[color:var(--red)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Cards */}
      <div className="grid gap-8 lg:grid-cols-2">
        {programs.map((p, i) => (
          <ProgramCard key={p.title} program={p} index={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

function ProgramCard({
  program,
  index,
  onOpen,
}: {
  program: Program;
  index: number;
  onOpen: (p: Program) => void;
}) {
  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-border/40 glass glass-hover hover-lift"
      style={{ animation: `cardEnter 0.5s cubic-bezier(.16,.7,.2,1) both`, animationDelay: `${index * 0.1}s` }}
    >
      {/* Animated border glow on hover */}
      <div className="pointer-events-none absolute -inset-px z-20 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ boxShadow: "0 0 0 1px color-mix(in oklab, var(--red) 40%, transparent), 0 0 30px color-mix(in oklab, var(--red) 15%, transparent)" }} />

      {/* Background silhouette */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-cover bg-center opacity-15 transition-all duration-700 group-hover:opacity-40"
        style={{ backgroundImage: `url(${cardBackImg})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[color:var(--s1)] via-[color:var(--s1)]/90 to-[color:var(--s1)]/20" />

      <div className="relative p-8 sm:p-10">
        <div className="text-eyebrow mb-2 flex items-center gap-2 text-[10px] text-[color:var(--red)]">
          <span className="inline-block h-px w-8 bg-[color:var(--red)]/60" />
          Program {String(index + 1).padStart(2, "0")}
        </div>
        <h3 className="text-display mt-2 text-3xl tracking-wide text-foreground group-hover:text-white transition-colors duration-300">{program.title}</h3>
        <p className="mt-3 max-w-[28rem] text-sm leading-relaxed text-muted-foreground">
          {program.desc}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {program.days.map((d) => (
            <span
              key={d}
              className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--red)]/20 bg-[color:var(--red)]/8 px-3 py-1 text-[11px] text-foreground/80 transition-colors duration-300 group-hover:border-[color:var(--red)]/40 group-hover:bg-[color:var(--red)]/12"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--red)] shadow-sm shadow-[color:var(--red)]/60" />
              {d}
            </span>
          ))}
        </div>

        <ul className="mt-6 space-y-3">
          {program.benefits.map((b) => (
            <li
              key={b}
              className="flex items-start gap-2.5 text-[13px] text-foreground/85"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--red)] shadow-sm shadow-[color:var(--red)]/50" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => onOpen(program)}
        className="text-eyebrow relative z-10 flex w-full items-center justify-between border-t border-border/40 bg-gradient-to-r from-[color:var(--s2)]/30 to-transparent px-8 py-4 sm:px-10 text-xs text-[color:var(--red2)] transition-all duration-500 hover:bg-[color:var(--red)]/12 hover:pl-12"
      >
        <span className="flex items-center gap-2">
          <span className="inline-block h-px w-4 bg-[color:var(--red)]/40 transition-all duration-300 group-hover:w-8" />
          View Program
        </span>
        <ArrowRight className="h-4 w-4 transition-all duration-500 group-hover:translate-x-2" />
      </button>
    </article>
  );
}

/* ─────────────── SCIENCE ─────────────── */
function ScienceSection() {
  const pts = [
    { icon: FlaskConical, label: "Evidence Based" },
    { icon: LineChart, label: "Data Driven" },
    { icon: Target, label: "Progress Focused" },
    { icon: Trophy, label: "Results Guaranteed" },
  ];
  return (
    <section id="science" className="reveal my-20 overflow-hidden rounded-2xl border border-border/40 glass shadow-xl shadow-black/20">
      <div className="grid gap-0 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative min-h-[320px]">
          <div className="rim-light pointer-events-none absolute inset-0 z-10 rounded-l-2xl" />
          <img
            src={scienceImg}
            alt="Heavy bench press in dark gym"
            loading="lazy"
            width={1024}
            height={768}
            className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-[color:var(--s1)]/95" />
          <div className="absolute inset-0 shadow-[inset_0_0_40px_color-mix(in_oklab,var(--red)_20%,transparent)] pointer-events-none" />
        </div>
        <div className="p-8 lg:p-14">
          <div className="text-eyebrow flex items-center gap-3 text-[10px] text-[color:var(--red)]">
            <span className="inline-block h-px w-10 bg-[color:var(--red)]/60" />
            Built On Science · Proven By Results
          </div>
          <h3 className="text-display mt-5 text-3xl sm:text-4xl text-foreground drop-shadow-sm">
            The Science Behind Our Programs
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Every program is built on peer-reviewed research and real-world data from
            thousands of lifters. We don't guess. We test, analyze, and optimize.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {pts.map((p, i) => (
              <div key={p.label} className="reveal group flex flex-col items-center gap-3 rounded-xl border border-border/30 bg-[color:var(--s2)]/40 p-5 text-center transition-all duration-500 hover:border-[color:var(--red)]/40 hover:bg-[color:var(--red)]/8 hover:shadow-lg hover:shadow-[color:var(--red)]/10 hover:-translate-y-1" style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[color:var(--red)]/30 bg-[color:var(--red)]/10 shadow-inner shadow-[color:var(--red)]/10 transition-all duration-500 group-hover:border-[color:var(--red)]/60 group-hover:shadow-md group-hover:shadow-[color:var(--red)]/20">
                  <p.icon className="h-5 w-5 text-[color:var(--red)] transition-transform duration-500 group-hover:scale-110" />
                </span>
                <span className="text-eyebrow text-[11px] text-foreground/90 group-hover:text-white transition-colors duration-300">
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── CTA ─────────────── */
function CTABanner() {
  return (
    <section className="reveal relative my-20 overflow-hidden rounded-2xl border border-[color:var(--red)]/30 bg-gradient-to-r from-[color:var(--red)]/20 via-[color:var(--s1)] to-[color:var(--s1)] p-8 sm:p-14 shadow-2xl shadow-[color:var(--red)]/10">
      <div className="glow-pulse absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 blur-3xl" style={{ background: "radial-gradient(ellipse at center, color-mix(in oklab, var(--red) 25%, transparent) 0%, transparent 65%)" }} />
      <div className="relative grid items-center gap-8 lg:grid-cols-[auto_1fr_auto]">
        <h3 className="text-display max-w-xs text-2xl leading-tight sm:text-3xl text-foreground drop-shadow-sm">
          Ready To Transform <br />
          Your Physique?
        </h3>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Join thousands of lifters who trust LKBOORIA to deliver real, measurable results.
        </p>
        <a
          href="#programs"
          className="btn-premium text-eyebrow group inline-flex w-fit items-center gap-2 rounded-md px-7 py-3.5 text-xs text-white"
        >
          Start Your Journey <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}

/* ─────────────── FOOTER ─────────────── */
function Footer() {
  return (
    <footer className="reveal py-20 text-center">
      <div className="mx-auto mb-8 h-px w-24 bg-gradient-to-r from-transparent via-[color:var(--red)]/60 to-transparent" />
      <div className="text-display text-4xl tracking-[0.08em] drop-shadow-[0_0_10px_color-mix(in_oklab,var(--red)_15%,transparent)]">
        LKB<span className="text-[color:var(--red)]">OO</span>RIA
      </div>
      <div className="text-eyebrow mt-3 text-[11px] text-muted-foreground tracking-[0.35em]">
        Science · Strength · Results
      </div>
      <div className="mx-auto mt-8 flex justify-center gap-6">
        {["Programs", "Science", "About", "Blog"].map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="text-eyebrow text-[10px] text-muted-foreground transition-colors duration-300 hover:text-[color:var(--red2)]"
          >
            {l}
          </a>
        ))}
      </div>
    </footer>
  );
}

/* ─────────────── EXERCISE MODAL ─────────────── */
function ExerciseModal({
  program,
  stats,
  onClose,
}: {
  program: Program | null;
  stats: { total: number; freq: string } | null;
  onClose: () => void;
}) {
  const days = program ? exerciseData[program.exerciseKey] ?? [] : [];

  return (
    <Dialog open={!!program} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-3xl gap-0 overflow-hidden border border-border/50 bg-background p-0 shadow-2xl shadow-black/60 sm:rounded-2xl"
        style={{ maxHeight: "92vh" }}
      >
        <DialogTitle className="sr-only">
          {program ? `${program.title} — Exercise Breakdown` : "Exercises"}
        </DialogTitle>
        <DialogDescription className="sr-only">
          Full exercise breakdown by training day.
        </DialogDescription>

        {/* Header */}
        <div className="relative border-b border-border/30 bg-[color:var(--s1)] p-6 sm:p-8">
          <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--red)]/5 to-transparent pointer-events-none" />
          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[color:var(--red)]/40 bg-[color:var(--red)]/10 shadow-inner shadow-[color:var(--red)]/10">
                <Dumbbell className="h-5 w-5 text-[color:var(--red)]" />
              </span>
              <div className="min-w-0">
                <div className="text-eyebrow text-[10px] text-[color:var(--red)] tracking-[0.3em]">
                  Exercise Breakdown
                </div>
                <h3 className="text-display mt-1 text-3xl sm:text-4xl text-foreground drop-shadow-sm">
                  Exercise Breakdown
                </h3>
                <div className="text-eyebrow mt-1 text-[11px] text-muted-foreground tracking-[0.15em]">
                  {program?.title} Program
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 transition-all duration-300 hover:border-[color:var(--red)]/50 hover:shadow-sm hover:shadow-[color:var(--red)]/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Stats */}
          {stats && (
            <div className="relative mt-6 grid grid-cols-2 gap-3 rounded-xl border border-border/30 bg-[color:var(--s2)]/50 p-4 sm:grid-cols-4 sm:gap-4">
              {[
                { icon: LayoutGrid, v: stats.total, l: "Total Exercises" },
                { icon: Activity, v: stats.freq, l: "Weekly Frequency" },
                { icon: Dumbbell, v: "20+", l: "Average Sets" },
                { icon: Leaf, v: "100%", l: "Natural Training" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <div className="mx-auto mb-2 grid h-8 w-8 place-items-center rounded-lg border border-[color:var(--red)]/30 bg-[color:var(--red)]/10 shadow-inner shadow-[color:var(--red)]/10">
                    <s.icon className="h-4 w-4 text-[color:var(--red)]" />
                  </div>
                  <div className="text-display text-2xl text-[color:var(--red)] drop-shadow-[0_0_8px_color-mix(in_oklab,var(--red)_20%,transparent)] sm:text-3xl">
                    {s.v}
                  </div>
                  <div className="text-eyebrow mt-0.5 text-[8px] text-muted-foreground tracking-[0.2em]">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-5" style={{ maxHeight: "55vh" }}>
          {days.map((day) => (
            <div
              key={day.day}
              className="rounded-xl border border-border/30 bg-[color:var(--s1)]/80 p-4 sm:p-5"
            >
              {/* Day header */}
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[color:var(--red)]/30 bg-[color:var(--red)]/10 shadow-inner shadow-[color:var(--red)]/10">
                  <DayIcon name={day.icon} className="h-4 w-4 text-[color:var(--red)]" />
                </span>
                <h4 className="text-display flex-1 truncate text-xl text-foreground">
                  {day.day}
                </h4>
                <span className="text-eyebrow text-[10px] text-muted-foreground tracking-[0.15em]">
                  {day.exercises.length} Exercises
                </span>
              </div>
              <div className="h-px w-full bg-gradient-to-r from-[color:var(--red)]/40 via-[color:var(--red)]/20 to-transparent mb-3" />

              {/* Exercise list */}
              <div className="space-y-2">
                {day.exercises.map((ex, i) => (
                  <div
                    key={ex.name + i}
                    className="group flex items-center gap-3 rounded-lg border border-border/30 bg-[color:var(--s2)]/40 px-3 py-3 transition-all duration-300 hover:border-[color:var(--red)]/30 hover:bg-[color:var(--red)]/5"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border/40 bg-[color:var(--s1)] text-display text-base text-muted-foreground group-hover:border-[color:var(--red)]/30 group-hover:text-[color:var(--red2)] transition-all duration-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-foreground group-hover:text-white transition-colors duration-300">
                        {ex.name}
                      </div>
                      <div className="truncate text-[11px] text-muted-foreground">
                        <span className="text-[color:var(--red2)]">{ex.sets}</span>{" "}
                        · {ex.muscles}
                      </div>
                    </div>
                    <a
                      href={ex.video}
                      target="_blank"
                      rel="noopener"
                      className="text-eyebrow inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[color:var(--red)]/30 bg-[color:var(--red)]/10 px-3 py-2 text-[10px] text-[color:var(--red2)] transition-all duration-300 hover:bg-[color:var(--red)]/20 hover:border-[color:var(--red)]/50 hover:shadow-md hover:shadow-[color:var(--red)]/15"
                    >
                      <Play className="h-3 w-3 fill-current" /> Watch Video
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="relative overflow-hidden border-t border-border/30 bg-[color:var(--s1)] p-5 sm:p-6">
          <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--red)]/8 via-transparent to-transparent pointer-events-none" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <h4 className="text-display text-xl text-foreground">Ready To Start Your Workout?</h4>
              <p className="text-xs text-muted-foreground">
                Train with science-based programming designed for maximum muscle growth and recovery.
              </p>
            </div>
            <a
              href="#programs"
              onClick={onClose}
              className="btn-premium text-eyebrow group inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs text-white"
            >
              <Zap className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" /> Start Training
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
