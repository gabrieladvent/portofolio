import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { experiences as Experiences } from "../../data/portfolio";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2025-05" → "May 2025". "Present" passes through untouched. */
function formatDate(value: string) {
    const match = /^(\d{4})-(\d{2})$/.exec(value);
    if (!match) return value;
    return `${months[Number(match[2]) - 1]} ${match[1]}`;
}

const row = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function TimelineItem({ experience }: { experience: (typeof Experiences)[number] }) {
    const [expanded, setExpanded] = useState(false);
    const [logoBroken, setLogoBroken] = useState(false);
    // Wordmark logos are far wider than tall; shrinking one to a 20px row makes
    // its lettering unreadable, so those get cropped to the mark on their left.
    const [isWordmark, setIsWordmark] = useState(false);
    const showLogo = experience.logo && !logoBroken;
    // The role still held now. Its node is filled and quietly pulses, so the eye
    // lands on "where I am today" as the drawn line reaches the top of the rail.
    const isCurrent = experience.endDate === "Present";
    const reduceMotion = useReducedMotion();

    return (
        <motion.div variants={row} className="relative pb-9 pl-9 last:pb-0">
            {/* Node on the rail */}
            {isCurrent ? (
                <span aria-hidden="true" className="absolute left-[3px] top-1.5 z-10 h-3 w-3">
                    {!reduceMotion && (
                        <motion.span
                            animate={{ scale: [1, 2.1], opacity: [0.5, 0] }}
                            transition={{ duration: 1.9, repeat: Infinity, ease: "easeOut" }}
                            className="absolute inset-0 rounded-full bg-emerald-500"
                        />
                    )}
                    <span className="absolute inset-0 rounded-full border-2 border-emerald-500 bg-emerald-500" />
                </span>
            ) : (
                <span
                    aria-hidden="true"
                    className="absolute left-[3px] top-1.5 z-10 h-3 w-3 rounded-full border-2 border-emerald-500 bg-white dark:bg-zinc-900"
                />
            )}

            <div className="flex items-center gap-2.5">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{experience.position}</h3>
                {isCurrent && (
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                        now
                    </span>
                )}
            </div>

            <div className="mt-2 flex items-center gap-2.5 text-sm">
                {showLogo ? (
                    <img
                        src={experience.logo}
                        alt=""
                        loading="lazy"
                        onError={() => setLogoBroken(true)}
                        onLoad={(event) => {
                            const { naturalWidth, naturalHeight } = event.currentTarget;
                            setIsWordmark(naturalWidth / naturalHeight > 1.8);
                        }}
                        className={`h-5 shrink-0 ${isWordmark
                            ? "w-5 object-cover object-left"
                            : "w-auto max-w-14 object-contain object-left"
                            }`}
                    />
                ) : (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-emerald-500/20 bg-emerald-500/10 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                        {experience.company.charAt(0)}
                    </span>
                )}
                <span className="truncate text-zinc-700 dark:text-zinc-300">{experience.company}</span>
            </div>

            <div className="mt-1.5 font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                {formatDate(experience.startDate)} — {formatDate(experience.endDate)}
            </div>

            <p
                className={`mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 ${expanded ? "" : "line-clamp-2"
                    }`}
            >
                {experience.description}
            </p>

            <button
                type="button"
                onClick={() => setExpanded((open) => !open)}
                aria-expanded={expanded}
                className="mt-1.5 text-sm text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
                {expanded ? "less" : "more"}
            </button>
        </motion.div>
    );
}

/**
 * The career history as a timeline: a rail down the left with a node per role,
 * and an emerald progress line that draws itself from top to bottom as the
 * section scrolls through the viewport. The items reveal in a stagger.
 *
 * Under reduced motion the progress line is simply full and the items are
 * present — no drawing, no stagger.
 */
export default function ExperienceTimeline({
    experiences,
}: {
    experiences: typeof Experiences;
}) {
    const reduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 75%", "end 65%"],
    });
    const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

    return (
        <div ref={ref} className="relative mt-6">
            {/* Rail track */}
            <span
                aria-hidden="true"
                className="absolute bottom-2 left-[8px] top-2 w-px bg-black/[0.08] dark:bg-white/[0.1]"
            />
            {/* Drawn progress */}
            <motion.span
                aria-hidden="true"
                style={reduceMotion ? { scaleY: 1 } : { scaleY: drawn }}
                className="absolute bottom-2 left-[8px] top-2 w-px origin-top bg-emerald-500"
            />

            <motion.div
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            >
                {experiences.map((experience) => (
                    <TimelineItem key={experience.id} experience={experience} />
                ))}
            </motion.div>
        </div>
    );
}
