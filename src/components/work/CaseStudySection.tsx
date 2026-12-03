import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

/**
 * A case-study section that reveals itself as it enters the viewport — a clip
 * from the bottom plus a short rise, so the content wipes up into place rather
 * than just fading. Plays once. Under reduced motion it is simply present.
 *
 * `label` is the small mono kicker above the section; `index` lets the page
 * give consecutive sections a touch of rhythm without each caller re-specifying
 * the reveal.
 */
export default function CaseStudySection({
    label,
    children,
    className = "",
}: {
    label?: string;
    children: ReactNode;
    className?: string;
}) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.section
            initial={reduceMotion ? false : { opacity: 0, y: 32, clipPath: "inset(0% 0% 12% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className={className}
        >
            {label && (
                <p className="mb-5 font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    {label}
                </p>
            )}
            {children}
        </motion.section>
    );
}
