import { useEffect, useMemo } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { personalInfo, projects, type Project } from "../data/portfolio";
import PageFooter from "../components/PageFooter";
import CaseStudyHero from "../components/work/CaseStudyHero";
import CaseStudySection from "../components/work/CaseStudySection";
import { MockPanel } from "../components/work/mocks/MonetraMocks";
import { byNewest } from "../utils/projectDate";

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
    return project.overview ? [project.overview] : paragraphsOf(project);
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

    useEffect(() => {
        if (project) document.title = `${project.title} — ${personalInfo.name}`;
    }, [project]);

    if (!project) return <NotFound />;

    const previous = ordered[index - 1];
    const next = ordered[index + 1];
    const link = project.liveUrl ?? project.githubUrl;
    const overview = overviewParagraphsOf(project);
    const stackGroups =
        project.stackGroups ?? [{ label: "Built with", items: project.technologies }];

    return (
        <>
            <main id="main">
                <CaseStudyHero project={project} />

                {project.metrics && project.metrics.length > 0 && (
                    <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
                        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                            {project.metrics.map((metric) => (
                                <div
                                    key={metric.label}
                                    className="rounded-2xl border border-black/[0.06] bg-white p-4 text-center dark:border-white/[0.07] dark:bg-zinc-900"
                                >
                                    <dd className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                                        {metric.value}
                                    </dd>
                                    <dt className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                                        {metric.label}
                                    </dt>
                                </div>
                            ))}
                        </dl>
                    </div>
                )}

                {/* Body: one max-w-7xl column so every text block starts at the
                    hero's left edge, with a wide, comfortable measure. */}
                <div className="mx-auto max-w-7xl space-y-24 px-4 pt-20 sm:space-y-28 sm:px-6 sm:pt-28">
                    <CaseStudySection label="Overview">
                        <div className="max-w-4xl space-y-6">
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

                    {(project.challenge || project.solution) && (
                        <CaseStudySection label="Challenge & Solution">
                            <div className="grid max-w-5xl gap-10 sm:grid-cols-2">
                                {project.challenge && (
                                    <div>
                                        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                            The challenge
                                        </h2>
                                        <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
                                            {project.challenge}
                                        </p>
                                    </div>
                                )}
                                {project.solution && (
                                    <div>
                                        <h2 className="text-lg font-semibold text-emerald-700 dark:text-emerald-400">
                                            The solution
                                        </h2>
                                        <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
                                            {project.solution}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </CaseStudySection>
                    )}

                    {project.features && project.features.length > 0 && (
                        <CaseStudySection label="Features">
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {project.features.map((feature) => (
                                    <div
                                        key={feature.title}
                                        className="group rounded-2xl border border-black/[0.06] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-28px_rgba(0,0,0,0.45)] dark:border-white/[0.07] dark:bg-zinc-900"
                                    >
                                        <h3 className="font-semibold text-zinc-900 transition-colors group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                                            {feature.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CaseStudySection>
                    )}

                    {project.gallery && project.gallery.length > 0 && (
                        <CaseStudySection label="A look inside">
                            <div className="-mt-2 mb-6 flex items-center justify-between gap-4">
                                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                                    Representative interface mock-ups, not screenshots of the live app.
                                </p>
                                <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400 sm:flex dark:text-zinc-500">
                                    drag to scroll
                                    <ArrowRight className="h-3 w-3" strokeWidth={2} />
                                </span>
                            </div>
                            {/* Horizontal rail: panels sit grayscale and warm to
                                full colour on hover, one at a time, the way the
                                earlier detail page handled its imagery. The strip
                                bleeds to the page edge so there is always a next
                                panel peeking in to invite the scroll. */}
                            <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
                                {project.gallery.map((panel, i) => (
                                    <figure
                                        key={`${panel.variant}-${i}`}
                                        className="group w-[82%] shrink-0 snap-center sm:w-[58%] lg:w-[46%]"
                                    >
                                        <div className="grayscale transition-[filter,transform] duration-500 ease-out group-hover:grayscale-0 group-hover:scale-[1.01]">
                                            <MockPanel variant={panel.variant} />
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
        </>
    );
}
