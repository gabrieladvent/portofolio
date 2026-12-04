import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import {
    personalInfo,
    projects,
    type GalleryImage,
    type Project,
} from "../data/portfolio";
import PageFooter from "../components/PageFooter";
import CaseStudyHero from "../components/work/CaseStudyHero";
import CaseStudySection from "../components/work/CaseStudySection";
import { MockPanel } from "../components/work/mocks/MonetraMocks";
import { byNewest, longStamp } from "../utils/projectDate";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const CATEGORY_LABELS: Record<Project["category"], string> = {
    web: "Web Development",
    backend: "Backend & Data",
    mobile: "Mobile",
    other: "Other",
};

/**
 * Paragraphs in portfolio.ts are written one per source line, with the template
 * literal's indentation baked in — so split on newlines and squash the leftover
 * whitespace rather than looking for blank-line separators, which only some of
 * the entries use.
 */
function paragraphsOf(project: Project) {
    return (project.longDescription ?? project.description)
        .split("\n")
        .map((line) => line.replace(/\s+/g, " ").trim())
        .filter(Boolean);
}

/**
 * The overview reads from whichever content a project has: a structured
 * `overview` line, otherwise the full prose. This is what lets every project —
 * richly documented or not — wear the same case-study shell.
 */
function overviewParagraphsOf(project: Project) {
    return project.overview
        ? project.overview.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
        : paragraphsOf(project);
}

function NotFound() {
    return (
        <>
            <main id="main" className="px-4 pt-32 pb-24 sm:px-6">
                <div className="mx-auto max-w-7xl rounded-3xl border border-black/[0.06] bg-white p-10 text-center shadow-sm dark:border-white/[0.07] dark:bg-zinc-900">
                    <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                        404
                    </p>
                    <h1 className="mt-3 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                        No such project
                    </h1>
                    <a
                        href="/work"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400"
                    >
                        <ArrowLeft className="h-4 w-4" strokeWidth={2} />
                        Back to all work
                    </a>
                </div>
            </main>
            <PageFooter />
        </>
    );
}

/**
 * The project facts, as a sticky editorial sidebar beside the overview — the
 * "contributed as / timeline / links" column the earlier detail page carried,
 * kept here so every case study (documented or not) shares one shape. It slides
 * in from the right, a different entrance from the prose it sits beside.
 */
function ProjectFacts({ project }: { project: Project }) {
    const reduceMotion = useReducedMotion();
    const link = project.liveUrl ?? project.githubUrl;

    const facts = [
        { label: "Contributed as", value: project.role ?? "Developer" },
        { label: "Discipline", value: CATEGORY_LABELS[project.category] },
        { label: "Timeline", value: longStamp(project.date) },
    ];

    return (
        <motion.aside
            initial={reduceMotion ? false : { opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="h-fit rounded-3xl border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-28px_rgba(0,0,0,0.35)] lg:sticky lg:top-24 dark:border-white/[0.07] dark:bg-zinc-900"
        >
            <dl className="space-y-5">
                {facts.map((fact) => (
                    <div key={fact.label}>
                        <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                            {fact.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {fact.value}
                        </dd>
                    </div>
                ))}
            </dl>

            {project.metrics && project.metrics.length > 0 && (
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.07]">
                    {project.metrics.map((metric) => (
                        <div key={metric.label}>
                            <dd className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                                {metric.value}
                            </dd>
                            <dt className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                                {metric.label}
                            </dt>
                        </div>
                    ))}
                </dl>
            )}

            {link && (
                <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex items-center gap-2 border-t border-black/[0.06] pt-6 text-sm font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:border-white/[0.07] dark:text-emerald-400"
                >
                    {project.liveUrl ? "Visit the project" : "View the repository"}
                    <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                    />
                </a>
            )}
        </motion.aside>
    );
}

/**
 * The body's one grayscale→colour image moment, for projects that carry no mock
 * gallery. It wipes up into view behind a clip-path, then warms from grey to
 * colour on hover — the editorial imagery the earlier design was known for,
 * kept as the signature it was.
 */
function EditorialFigure({ project }: { project: Project }) {
    const reduceMotion = useReducedMotion();
    return (
        <motion.figure
            initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(14% 0 0 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="group relative overflow-hidden rounded-[28px] border border-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_30px_60px_-34px_rgba(0,0,0,0.5)] dark:border-white/[0.08]"
        >
            <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03] md:group-hover:grayscale-0"
            />
            <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/70 to-transparent p-5 font-mono text-[11px] uppercase tracking-widest text-white/85">
                <span>{project.title}</span>
                <span className="hidden sm:inline">hover to colour</span>
            </figcaption>
        </motion.figure>
    );
}

/**
 * Full-screen viewer for a gallery image. Opens on click, dims the page behind
 * it, and shows the picture in full colour at size. Lenis is paused while it is
 * open — the same stop/start the nav drawer uses — so the backdrop doesn't
 * scroll; Escape or a click outside closes it.
 */
function Lightbox({ item, onClose }: { item: GalleryImage | null; onClose: () => void }) {
    const reduceMotion = useReducedMotion();
    const lenis = useLenis();
    const open = Boolean(item);

    useEffect(() => {
        if (!open) return;
        lenis?.stop();
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            lenis?.start();
        };
    }, [open, lenis, onClose]);

    return (
        <AnimatePresence>
            {item && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label={item.alt ?? item.caption}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    onClick={onClose}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
                >
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
                    >
                        <X className="h-5 w-5" strokeWidth={2} />
                    </button>
                    <motion.figure
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        onClick={(event) => event.stopPropagation()}
                        className="flex max-h-full max-w-5xl flex-col items-center gap-4"
                    >
                        <img
                            src={item.src}
                            alt={item.alt ?? item.caption}
                            className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
                        />
                        {item.caption && (
                            <figcaption className="text-center font-mono text-xs text-white/70">
                                {item.caption}
                            </figcaption>
                        )}
                    </motion.figure>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

/**
 * Newer / Older neighbours as cinematic cards: the next project's cover sits
 * behind the label, grayscale and dim, and warms up on hover while the whole
 * card lifts. A reader leaving one case study is handed straight into the next.
 */
function NeighbourCard({
    project,
    direction,
}: {
    project: Project;
    direction: "newer" | "older";
}) {
    const older = direction === "older";
    return (
        <a
            href={`/work/${project.id}`}
            className={`group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_28px_56px_-30px_rgba(0,0,0,0.5)] dark:border-white/[0.07] dark:bg-zinc-900 ${older ? "items-end text-right" : "items-start"
                }`}
        >
            {/* Cover, revealed on hover */}
            <img
                src={project.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 grayscale transition-all duration-500 group-hover:opacity-[0.14] group-hover:grayscale-0"
            />
            <span
                className={`relative flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500 ${older ? "flex-row" : ""
                    }`}
            >
                {!older && <ArrowLeft className="h-3 w-3" strokeWidth={2} />}
                {older ? "Older" : "Newer"}
                {older && <ArrowRight className="h-3 w-3" strokeWidth={2} />}
            </span>
            <span className="relative mt-2 block text-lg font-semibold text-zinc-900 transition-colors group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                {project.title}
            </span>
        </a>
    );
}

function Neighbours({ previous, next }: { previous?: Project; next?: Project }) {
    if (!previous && !next) return null;
    return (
        <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6">
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                Keep exploring
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
                {previous ? <NeighbourCard project={previous} direction="newer" /> : <span />}
                {next && <NeighbourCard project={next} direction="older" />}
            </div>
        </section>
    );
}

export default function CaseStudyPage({ slug }: { slug: string }) {
    // Same ordering as the grid, so "next" on the page means "next" in the list.
    const ordered = useMemo(() => projects.slice().sort(byNewest), []);
    const index = ordered.findIndex((p) => p.id === slug);
    const project = index === -1 ? undefined : ordered[index];

    const [lightbox, setLightbox] = useState<GalleryImage | null>(null);
    const closeLightbox = useCallback(() => setLightbox(null), []);

    useEffect(() => {
        if (project) document.title = `${project.title} — ${personalInfo.name}`;
    }, [project]);

    if (!project) return <NotFound />;

    const previous = ordered[index - 1];
    const next = ordered[index + 1];
    const link = project.liveUrl ?? project.githubUrl;
    const overview = overviewParagraphsOf(project);
    const hasGallery = Boolean(project.gallery && project.gallery.length > 0);
    const stackGroups =
        project.stackGroups ?? [{ label: "Built with", items: project.technologies }];

    return (
        <>
            <main id="main">
                <CaseStudyHero project={project} />

                {/* Body: one max-w-7xl column so every block starts at the hero's
                    left edge. The overview runs beside a sticky facts column —
                    the editorial character the earlier detail page had. */}
                <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28">
                    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
                        <CaseStudySection label="Overview">
                            <div className="max-w-2xl space-y-6">
                                {overview.map((paragraph, i) => (
                                    <p
                                        key={paragraph.slice(0, 40)}
                                        className={
                                            i === 0
                                                ? "text-xl font-medium leading-relaxed text-zinc-900 dark:text-zinc-100"
                                                : "leading-relaxed text-zinc-600 dark:text-zinc-300"
                                        }
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </CaseStudySection>

                        <ProjectFacts project={project} />
                    </div>

                    {/* The editorial image lives here only when there is no mock
                        gallery below to carry the grayscale→colour treatment. */}
                    {!hasGallery && (
                        <div className="mt-20 sm:mt-28">
                            <EditorialFigure project={project} />
                        </div>
                    )}

                    <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
                        {(project.challenge || project.solution) && (
                            <CaseStudySection label="Challenge & Solution">
                                <div className="grid max-w-5xl gap-10 sm:grid-cols-2">
                                    {project.challenge && (
                                        <motion.div
                                            initial={{ opacity: 0, x: -24 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, amount: 0.4 }}
                                            transition={{ duration: 0.6, ease: EASE }}
                                        >
                                            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                                The challenge
                                            </h2>
                                            <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
                                                {project.challenge}
                                            </p>
                                        </motion.div>
                                    )}
                                    {project.solution && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 24 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, amount: 0.4 }}
                                            transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
                                        >
                                            <h2 className="text-lg font-semibold text-emerald-700 dark:text-emerald-400">
                                                The solution
                                            </h2>
                                            <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
                                                {project.solution}
                                            </p>
                                        </motion.div>
                                    )}
                                </div>
                            </CaseStudySection>
                        )}

                        {project.features && project.features.length > 0 && (
                            <CaseStudySection label="Features">
                                <motion.div
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.2 }}
                                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
                                    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                                >
                                    {project.features.map((feature) => (
                                        <motion.div
                                            key={feature.title}
                                            variants={{
                                                hidden: { opacity: 0, y: 24, scale: 0.98 },
                                                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
                                            }}
                                            className="group rounded-2xl border border-black/[0.06] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-500/40 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-28px_rgba(0,0,0,0.45)] dark:border-white/[0.07] dark:bg-zinc-900"
                                        >
                                            <h3 className="font-semibold text-zinc-900 transition-colors group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                                                {feature.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                                                {feature.detail}
                                            </p>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </CaseStudySection>
                        )}

                        {hasGallery && (
                            <CaseStudySection label="A look inside">
                                <div className="-mt-2 mb-6 flex items-center justify-between gap-4">
                                    {/* The disclaimer only stands when the rail is actually
                                        mock-ups; a gallery of real screenshots shouldn't
                                        disavow itself. */}
                                    <p className="text-xs text-zinc-400 dark:text-zinc-500">
                                        {project.gallery!.some((panel) => panel.kind === "mock")
                                            ? "Representative interface mock-ups, not screenshots of the live app."
                                            : "A look at the project itself."}
                                    </p>
                                    <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400 sm:flex dark:text-zinc-500">
                                        drag to scroll
                                        <ArrowRight className="h-3 w-3" strokeWidth={2} />
                                    </span>
                                </div>
                                {/* Horizontal rail: panels sit grayscale and warm to
                                    full colour on hover, one at a time, the way the
                                    earlier detail page handled its imagery. */}
                                <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
                                    {project.gallery!.map((panel, i) => (
                                        <figure
                                            key={`${panel.kind === "image" ? panel.src : panel.variant}-${i}`}
                                            className="group w-[82%] shrink-0 snap-center sm:w-[58%] lg:w-[46%]"
                                        >
                                            <div className="grayscale transition-[filter,transform] duration-500 ease-out group-hover:grayscale-0 group-hover:scale-[1.01]">
                                                {panel.kind === "image" ? (
                                                    // A real screenshot shares the mock's frame and aspect
                                                    // so the rail stays one size — never larger. Click to
                                                    // open it full-size in the lightbox.
                                                    <button
                                                        type="button"
                                                        onClick={() => setLightbox(panel)}
                                                        aria-label={`View ${panel.caption} larger`}
                                                        className="relative block w-full cursor-zoom-in"
                                                    >
                                                        <img
                                                            src={panel.src}
                                                            alt={panel.alt ?? panel.caption}
                                                            loading="lazy"
                                                            decoding="async"
                                                            className="aspect-[16/10] w-full rounded-2xl border border-black/[0.06] object-cover shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-28px_rgba(0,0,0,0.35)] dark:border-white/[0.08]"
                                                        />
                                                        <span className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                                                            <Expand className="h-4 w-4" strokeWidth={2} />
                                                        </span>
                                                    </button>
                                                ) : (
                                                    <MockPanel variant={panel.variant} />
                                                )}
                                            </div>
                                            <figcaption className="mt-3 font-mono text-xs text-zinc-400 dark:text-zinc-500">
                                                {panel.caption}
                                            </figcaption>
                                        </figure>
                                    ))}
                                </div>
                            </CaseStudySection>
                        )}

                        <CaseStudySection label="Technology">
                            <div className="max-w-4xl space-y-6">
                                {stackGroups.map((group) => (
                                    <div key={group.label}>
                                        <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                                            {group.label}
                                        </h3>
                                        <ul className="mt-3 flex flex-wrap gap-2">
                                            {group.items.map((item) => (
                                                <li
                                                    key={item}
                                                    className="rounded-full border border-black/[0.08] px-3 py-1.5 font-mono text-xs text-zinc-600 dark:border-white/[0.1] dark:text-zinc-300"
                                                >
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </CaseStudySection>
                    </div>
                </div>

                {/* Final showcase / CTA */}
                <div className="mx-auto mt-28 max-w-7xl px-4 sm:px-6">
                    <CaseStudySection className="overflow-hidden rounded-[32px] border border-black/[0.06] bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent px-6 py-16 text-center sm:py-24 dark:border-white/[0.08]">
                        <h2 className="mx-auto max-w-2xl text-2xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
                            {project.tagline ?? project.description}
                        </h2>
                        {link && (
                            <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-emerald-500 dark:hover:text-white"
                            >
                                {project.liveUrl ? "Visit the project" : "View the repository"}
                                <ArrowUpRight
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    strokeWidth={2}
                                />
                            </a>
                        )}
                    </CaseStudySection>
                </div>

                <Neighbours previous={previous} next={next} />
            </main>

            <PageFooter />

            <Lightbox item={lightbox} onClose={closeLightbox} />
        </>
    );
}
