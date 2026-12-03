/**
 * Registry of representative mock panels for structured case-study galleries.
 * Each entry is a stylized UI drawn in the site's design language — a
 * *representation* of the product, never a real screenshot. A case study's
 * `gallery` references these by `variant`.
 *
 * Task 5 fills this with Monetra's panels; the registry pattern keeps the
 * gallery renderer (CaseStudyPage) agnostic to which project it draws.
 */
import type { FC } from "react";

/** Shown when a gallery references a variant that has no component yet. */
const FallbackPanel: FC = () => (
    <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-dashed border-black/[0.12] bg-white font-mono text-xs text-zinc-400 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-500">
        preview
    </div>
);

/**
 * Internal registry — not exported, so this file exports only the `MockPanel`
 * component (keeps React Fast Refresh happy). Task 5 adds panel components and
 * their entries here.
 */
const MOCK_PANELS: Record<string, FC> = {};

/** Resolve a gallery `variant` to its mock component, or a neutral fallback. */
export function MockPanel({ variant }: { variant: string }) {
    const Panel = MOCK_PANELS[variant] ?? FallbackPanel;
    return <Panel />;
}
