import { ArrowUpRight } from "lucide-react";
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
    type MotionStyle,
} from "motion/react";
import type { Project } from "../../data/portfolio";
import { shortStamp } from "../../utils/projectDate";
import { useMagnetic } from "../../hooks/useMagnetic";
import { useGsapScroll } from "../../hooks/useGsapScroll";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

/**
 * Accent per panel, chosen by position so the rhythm survives filtering and
 * adding a project never means picking a colour. Mirrors FolderCard's TINTS.
 */
const TINTS = [
    "#34d399", // emerald
    "#818cf8", // indigo
    "#f472b6", // pink
    "#fbbf24", // amber
    "#22d3ee", // cyan
    "#fb923c", // orange
] as const;

/**
 * A featured project as a large, cinematic panel: an oversized cover that
 * parallaxes against the page as it passes, 3D tilt toward the pointer, and a
 * magnetic call to the case study. Panels alternate image/text side so the
 * column reads as a composed sequence rather than a list.
 *
 * Motion is layered by tool, never doubled up: Framer drives the entrance and
 * the hover tilt, GSAP scrubs the cover's parallax, Lenis carries the scroll.
 * All of it bows out under `prefers-reduced-motion`.
 */
export default function FeaturedProject({
    project,
    index,
}: {
    project: Project;
    index: number;
}) {
    const reduceMotion = useReducedMotion();
    const flip = index % 2 === 1;
    const tint = TINTS[index % TINTS.length];

    // Cover parallax: the image is taller than its frame, and GSAP slides it
    // within that slack as the panel travels through the viewport.
    const scope = useGsapScroll<HTMLDivElement>(({ gsap, self }) => {
        const image = self.querySelector("[data-parallax]");
        if (!image) return;
        gsap.fromTo(
            image,
            { yPercent: -12 },
            {
                yPercent: 12,
                ease: "none",
                scrollTrigger: {
                    trigger: self,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            },
        );
    });

    // Pointer tilt. Raw pointer offset → springy rotation, so the card settles
    // with a little weight instead of snapping to the cursor.
    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const spring = { stiffness: 150, damping: 18, mass: 0.6 } as const;
    const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), spring);
    const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), spring);

    const tiltEnabled =
        !reduceMotion &&
        typeof window !== "undefined" &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const onPointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
        if (!tiltEnabled) return;
        const rect = event.currentTarget.getBoundingClientRect();
        px.set((event.clientX - rect.left) / rect.width - 0.5);
        py.set((event.clientY - rect.top) / rect.height - 0.5);
    };
    const onPointerLeave = () => {
        px.set(0);
        py.set(0);
    };

    const { ref: ctaRef, style: ctaStyle, handlers: ctaHandlers } =
        useMagnetic<HTMLSpanElement>(0.4);

    const tiltStyle: MotionStyle = tiltEnabled
        ? { rotateX, rotateY, transformPerspective: 1200, transformStyle: "preserve-3d" }
        : {};

    return (
        <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="min-w-0"
        >
            <motion.a
                href={`/work/${project.id}`}
                onPointerMove={onPointerMove}
                onPointerLeave={onPointerLeave}
                style={tiltStyle}
                className="group grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12"
            >
                {/* ── Cover ──────────────────────────────────────────── */}
                <div
                    ref={scope}
                    className={`relative aspect-[4/3] overflow-hidden rounded-[28px] border border-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_30px_60px_-32px_rgba(0,0,0,0.5)] dark:border-white/[0.08] ${flip ? "lg:order-2" : ""
                        }`}
                >
                    <img
                        data-parallax
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        // Taller than the frame so parallax never reveals an edge.
                        className="absolute inset-x-0 top-[-12%] h-[124%] w-full object-cover grayscale transition-[filter,transform] duration-700 ease-out will-change-transform group-hover:scale-[1.03] md:group-hover:grayscale-0"
                    />
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{ background: `linear-gradient(180deg, ${tint}22, transparent 42%)` }}
                    />
                    {/* Index chip, floating at depth */}
                    <span
                        aria-hidden="true"
                        className="absolute left-5 top-5 font-mono text-xs tracking-widest text-white/90 mix-blend-difference"
                    >
                        {String(index + 1).padStart(2, "0")}
                    </span>
                </div>

                {/* ── Copy ───────────────────────────────────────────── */}
                <div className={`min-w-0 ${flip ? "lg:order-1 lg:pr-4" : "lg:pl-4"}`}>
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                        <span style={{ color: tint }}>●</span>
                        <span>{project.role ?? "Developer"}</span>
                        <span className="text-zinc-300 dark:text-zinc-600">/</span>
                        <span className="tabular-nums">{shortStamp(project.date)}</span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
                        {project.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {project.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.slice(0, 5).map((tech) => (
                            <li
                                key={tech}
                                className="rounded-full border border-black/[0.08] px-2.5 py-1 font-mono text-[11px] text-zinc-500 dark:border-white/[0.1] dark:text-zinc-400"
                            >
                                {tech}
                            </li>
                        ))}
                    </ul>

                    <motion.span
                        ref={ctaRef}
                        {...ctaHandlers}
                        style={ctaStyle}
                        className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-zinc-900 transition-colors group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400"
                    >
                        View case study
                        <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={2}
                        />
                    </motion.span>
                </div>
            </motion.a>
        </motion.article>
    );
}
