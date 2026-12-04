import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "../../data/portfolio";
import { longStamp } from "../../utils/projectDate";
import { useGsapScroll } from "../../hooks/useGsapScroll";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const CATEGORY_LABELS: Record<Project["category"], string> = {
    web: "Web Development",
    backend: "Backend & Data",
    mobile: "Mobile",
    other: "Other",
};

/**
 * The opening of a structured case study: a full-bleed cover that parallaxes
 * behind the title as the reader scrolls in, with the essentials (title,
 * tagline, role, date, link) laid over a scrim. The entrance is a staggered
 * reveal; under reduced motion it is simply present.
 */
export default function CaseStudyHero({ project }: { project: Project }) {
    const reduceMotion = useReducedMotion();
    const link = project.liveUrl ?? project.githubUrl;
    // Prose projects carry no tagline; the one-line description reads the same
    // way under the title, so every hero has a subtitle.
    const subtitle = project.tagline ?? project.description;

    const scope = useGsapScroll<HTMLElement>(({ gsap, self }) => {
        const image = self.querySelector("[data-cover]");
        if (!image) return;
        gsap.fromTo(
            image,
            { yPercent: -10 },
            {
                yPercent: 14,
                ease: "none",
                scrollTrigger: { trigger: self, start: "top top", end: "bottom top", scrub: true },
            },
        );
    });

    const container = {
        hidden: {},
        show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
    };
    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
    };

    return (
        <section
            ref={scope}
            className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden"
        >
            {/* Cover, taller than the frame so the parallax never shows an edge */}
            <img
                data-cover
                src={project.image}
                alt={project.title}
                decoding="async"
                className="absolute inset-x-0 top-[-14%] h-[128%] w-full object-cover"
            />
            <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25"
            />

            <motion.div
                variants={reduceMotion ? undefined : container}
                initial={reduceMotion ? false : "hidden"}
                animate={reduceMotion ? false : "show"}
                className="relative mx-auto flex min-h-[64vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32"
            >
                <motion.a
                    variants={reduceMotion ? undefined : item}
                    href="/work"
                    className="inline-flex w-fit items-center gap-2 font-mono text-xs text-white/70 transition-colors hover:text-emerald-300"
                >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
                    all work
                </motion.a>

                <motion.h1
                    variants={reduceMotion ? undefined : item}
                    className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl"
                >
                    {project.title}
                </motion.h1>

                {subtitle && (
                    <motion.p
                        variants={reduceMotion ? undefined : item}
                        className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                    >
                        {subtitle}
                    </motion.p>
                )}

                <motion.div
                    variants={reduceMotion ? undefined : item}
                    className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-widest text-white/60"
                >
                    <span>{project.role ?? "Developer"}</span>
                    <span className="text-white/30">/</span>
                    <span>{CATEGORY_LABELS[project.category]}</span>
                    <span className="text-white/30">/</span>
                    <span className="tabular-nums">{longStamp(project.date)}</span>
                    {link && (
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 text-emerald-300 transition-colors hover:text-emerald-200"
                        >
                            View project
                            <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                strokeWidth={2}
                            />
                        </a>
                    )}
                </motion.div>
            </motion.div>
        </section>
    );
}
