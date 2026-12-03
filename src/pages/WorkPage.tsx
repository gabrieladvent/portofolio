import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { personalInfo, projects, type Project } from "../data/portfolio";
import FolderCard from "../components/work/FolderCard";
import FeaturedProject from "../components/work/FeaturedProject";
import PageFooter from "../components/PageFooter";
import { byNewest, yearOf } from "../utils/projectDate";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const CATEGORY_LABELS: Record<Project["category"], string> = {
    web: "Web Development",
    backend: "Backend & Data",
    mobile: "Mobile",
    other: "Other",
};

function FilterGroup({
    title,
    options,
    active,
    onToggle,
}: {
    title: string;
    options: { value: string; label: string; count: number }[];
    active: string[];
    onToggle: (value: string) => void;
}) {
    return (
        <div>
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
            <ul className="mt-3 space-y-1">
                {options.map((option) => {
                    const on = active.includes(option.value);
                    return (
                        <li key={option.value}>
                            <button
                                type="button"
                                onClick={() => onToggle(option.value)}
                                aria-pressed={on}
                                className="group flex w-full items-center gap-2.5 py-1 text-left"
                            >
                                {/* Always rendered so switching state never shifts the label */}
                                <span
                                    aria-hidden="true"
                                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${on ? "bg-emerald-500" : "bg-transparent"
                                        }`}
                                />
                                <span
                                    className={`min-w-0 truncate text-sm transition-colors ${on
                                        ? "font-medium text-zinc-900 dark:text-zinc-100"
                                        : "text-zinc-400 group-hover:text-zinc-900 dark:text-zinc-500 dark:group-hover:text-zinc-200"
                                        }`}
                                >
                                    {option.label}
                                </span>
                                <span className="ml-auto font-mono text-[11px] tabular-nums text-zinc-300 dark:text-zinc-600">
                                    {option.count}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

/**
 * The work index as a composed showcase: a sequence of large cinematic panels
 * for the featured projects, then the rest of the work as a filterable archive.
 * The two never overlap — a project is either in the highlight reel or in the
 * archive below it, so the page never shows the same project twice.
 */
export default function WorkPage() {
    const [years, setYears] = useState<string[]>([]);
    const [categories, setCategories] = useState<string[]>([]);

    useEffect(() => {
        document.title = `Work — ${personalInfo.name}`;
    }, []);

    const featured = useMemo(
        () => projects.filter((p) => p.featured).slice().sort(byNewest),
        [],
    );

    // Everything not in the highlight reel. The archive and its filters are
    // built from exactly this set, so the two sections are disjoint.
    const archive = useMemo(() => projects.filter((p) => !p.featured), []);

    // Options come from the archive, so a filter can never advertise an empty set.
    const yearOptions = useMemo(() => {
        const counts = new Map<string, number>();
        for (const project of archive) {
            const year = yearOf(project.date);
            if (year) counts.set(year, (counts.get(year) ?? 0) + 1);
        }
        return [...counts.entries()]
            .sort((a, b) => b[0].localeCompare(a[0]))
            .map(([value, count]) => ({ value, label: value, count }));
    }, [archive]);

    const categoryOptions = useMemo(
        () =>
            (["web", "backend", "mobile", "other"] as const)
                .map((value) => ({
                    value,
                    label: CATEGORY_LABELS[value],
                    count: archive.filter((p) => p.category === value).length,
                }))
                .filter((option) => option.count > 0),
        [archive],
    );

    const visible = useMemo(
        () =>
            archive
                .filter((p) => !years.length || years.includes(yearOf(p.date)))
                .filter((p) => !categories.length || categories.includes(p.category))
                .slice()
                .sort(byNewest),
        [archive, years, categories],
    );

    const filtering = years.length > 0 || categories.length > 0;

    const toggle = (setter: typeof setYears) => (value: string) =>
        setter((current) =>
            current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
        );

    const clear = () => {
        setYears([]);
        setCategories([]);
    };

    return (
        <>
            <main id="main" className="px-4 pt-24 sm:px-6 sm:pt-28">
                <div className="mx-auto max-w-7xl">
                    {/* ── Masthead ─────────────────────────────────────── */}
                    <motion.header
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="max-w-2xl"
                    >
                        <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                            Selected work
                        </p>
                        <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-100">
                            Things I&apos;ve designed, built, and shipped.
                        </h1>
                        <p className="mt-4 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                            {featured.length} projects I keep coming back to, then{" "}
                            {archive.length} more in the archive below.
                        </p>
                    </motion.header>

                    {/* ── Featured panels ──────────────────────────────── */}
                    <section className="mt-16 flex flex-col gap-20 sm:mt-24 sm:gap-28">
                        {featured.map((project, index) => (
                            <FeaturedProject key={project.id} project={project} index={index} />
                        ))}
                    </section>

                    {/* ── Archive ──────────────────────────────────────── */}
                    <section className="mt-28 border-t border-black/[0.08] pt-14 sm:mt-36 dark:border-white/[0.08]">
                        <div className="grid gap-8 lg:grid-cols-[248px_minmax(0,1fr)] lg:items-start">
                            <motion.aside
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.5, ease: EASE }}
                                className="min-w-0 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-28px_rgba(0,0,0,0.35)] lg:sticky lg:top-24 dark:border-white/[0.07] dark:bg-zinc-900"
                            >
                                <h2 className="text-2xl font-bold tracking-tight text-zinc-200 dark:text-zinc-700">
                                    ARCHIVE
                                </h2>

                                <div className="mt-6 flex items-center justify-between gap-3">
                                    <span className="font-mono text-xs uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
                                        Filters
                                    </span>
                                    {filtering && (
                                        <button
                                            type="button"
                                            onClick={clear}
                                            className="font-mono text-[11px] text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                                        >
                                            clear
                                        </button>
                                    )}
                                </div>

                                <div className="mt-5 grid grid-cols-2 gap-6 lg:grid-cols-1">
                                    <FilterGroup
                                        title="Year"
                                        options={yearOptions}
                                        active={years}
                                        onToggle={toggle(setYears)}
                                    />
                                    <FilterGroup
                                        title="Category"
                                        options={categoryOptions}
                                        active={categories}
                                        onToggle={toggle(setCategories)}
                                    />
                                </div>
                            </motion.aside>

                            <div className="min-w-0">
                                <div className="mb-5 flex items-baseline justify-between gap-4 px-1">
                                    <p className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                                        {visible.length} {visible.length === 1 ? "project" : "projects"}
                                    </p>
                                </div>

                                {visible.length === 0 ? (
                                    <div className="rounded-2xl border border-dashed border-black/[0.12] px-6 py-16 text-center dark:border-white/10">
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                            Nothing filed under that combination.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={clear}
                                            className="mt-3 text-sm font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400"
                                        >
                                            Show everything
                                        </button>
                                    </div>
                                ) : (
                                    <motion.div
                                        layout
                                        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                                    >
                                        <AnimatePresence mode="popLayout">
                                            {visible.map((project, index) => (
                                                <FolderCard key={project.id} project={project} index={index} />
                                            ))}
                                        </AnimatePresence>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <PageFooter />
        </>
    );
}
