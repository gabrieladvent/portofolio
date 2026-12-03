/**
 * Representative mock panels for structured case-study galleries. Each is a
 * stylized UI drawn in the site's own design language — a *representation* of
 * the product, never a real screenshot. A case study's `gallery` references
 * these by `variant`.
 *
 * Monetra is IDR-first, so amounts read as Rupiah. The numbers are illustrative.
 */
import type { FC, ReactNode } from "react";

/* ── Shared chrome ──────────────────────────────────────────────────────── */

function Frame({ children }: { children: ReactNode }) {
    return (
        <div className="flex aspect-[16/10] flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-28px_rgba(0,0,0,0.35)] dark:border-white/[0.08] dark:bg-zinc-900 sm:p-5">
            {children}
        </div>
    );
}

function TopBar({ title }: { title: string }) {
    return (
        <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                {title}
            </span>
            <span className="flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
        </div>
    );
}

/* ── Dashboard ──────────────────────────────────────────────────────────── */

const DashboardMock: FC = () => (
    <Frame>
        <TopBar title="Monetra — Home" />
        <div className="rounded-xl bg-emerald-500/10 p-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Safe to spend
            </p>
            <p className="mt-1 text-xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
                Rp 2.480.000
            </p>
            <p className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                after holds · reservations · bills
            </p>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
            {[
                ["BCA", "8.9jt"],
                ["GoPay", "420rb"],
                ["Cash", "150rb"],
            ].map(([name, amount]) => (
                <div key={name} className="rounded-lg border border-black/[0.06] p-2 dark:border-white/[0.08]">
                    <p className="font-mono text-[9px] text-zinc-400 dark:text-zinc-500">{name}</p>
                    <p className="mt-0.5 text-xs font-semibold tabular-nums text-zinc-800 dark:text-zinc-200">
                        {amount}
                    </p>
                </div>
            ))}
        </div>
        <div className="mt-auto flex items-end gap-1.5 pt-3" aria-hidden="true">
            {[40, 65, 35, 80, 55, 70, 48].map((h, i) => (
                <span
                    key={i}
                    className="flex-1 rounded-sm bg-emerald-400/70"
                    style={{ height: `${h}%` }}
                />
            ))}
        </div>
    </Frame>
);

/* ── Ledger (double-entry) ──────────────────────────────────────────────── */

const LedgerMock: FC = () => (
    <Frame>
        <TopBar title="Transaction — posted" />
        <div className="flex items-center justify-between rounded-xl border border-black/[0.06] p-3 dark:border-white/[0.08]">
            <div>
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Groceries</p>
                <p className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">Superindo · 12 Nov</p>
            </div>
            <p className="text-sm font-semibold tabular-nums text-rose-500">− Rp 185.000</p>
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Journal entry
        </p>
        <div className="mt-2 space-y-1.5">
            <div className="flex items-center justify-between rounded-lg bg-black/[0.03] px-3 py-1.5 dark:bg-white/[0.04]">
                <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">Expenses: Food</span>
                <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                    Dr 185.000
                </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-black/[0.03] px-3 py-1.5 dark:bg-white/[0.04]">
                <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300">Asset: BCA</span>
                <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                    Cr 185.000
                </span>
            </div>
        </div>
        <div className="mt-auto flex items-center gap-1.5 pt-3">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">balanced · immutable</span>
        </div>
    </Frame>
);

/* ── Budgets ────────────────────────────────────────────────────────────── */

const BudgetsMock: FC = () => (
    <Frame>
        <TopBar title="Budgets — November" />
        <div className="space-y-3">
            {[
                ["Food & dining", 72, "rollover +120rb"],
                ["Transport", 45, ""],
                ["Subscriptions", 90, ""],
            ].map(([label, pct, note]) => (
                <div key={label as string}>
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
                        <span className="font-mono text-[10px] tabular-nums text-zinc-400 dark:text-zinc-500">
                            {pct as number}%
                        </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/10">
                        <div
                            className={`h-full rounded-full ${(pct as number) >= 90 ? "bg-amber-400" : "bg-emerald-400"}`}
                            style={{ width: `${pct}%` }}
                        />
                    </div>
                    {note ? (
                        <span className="mt-1 inline-block font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
                            {note as string}
                        </span>
                    ) : null}
                </div>
            ))}
        </div>
    </Frame>
);

/* ── AI inbox (proposes, user approves) ─────────────────────────────────── */

const AiInboxMock: FC = () => (
    <Frame>
        <TopBar title="Assistant — Inbox" />
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-3">
            <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                    AI
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                    Suggestion
                </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                This <span className="font-semibold">Rp 185.000</span> at Superindo looks like
                {" "}
                <span className="font-semibold">Food &amp; dining</span>. Categorize it?
            </p>
            <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-medium text-white">
                    Approve
                </span>
                <span className="rounded-full border border-black/[0.1] px-3 py-1 text-[11px] text-zinc-500 dark:border-white/[0.14] dark:text-zinc-400">
                    Dismiss
                </span>
            </div>
        </div>
        <p className="mt-auto pt-3 font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
            Nothing posts until you approve.
        </p>
    </Frame>
);

/* ── Registry ───────────────────────────────────────────────────────────── */

/** Shown when a gallery references a variant that has no component. */
const FallbackPanel: FC = () => (
    <Frame>
        <div className="flex flex-1 items-center justify-center font-mono text-xs text-zinc-400 dark:text-zinc-500">
            preview
        </div>
    </Frame>
);

/**
 * Internal registry — not exported, so this file exports only the `MockPanel`
 * component (keeps React Fast Refresh happy).
 */
const MOCK_PANELS: Record<string, FC> = {
    dashboard: DashboardMock,
    ledger: LedgerMock,
    budgets: BudgetsMock,
    "ai-inbox": AiInboxMock,
};

/** Resolve a gallery `variant` to its mock component, or a neutral fallback. */
export function MockPanel({ variant }: { variant: string }) {
    const Panel = MOCK_PANELS[variant] ?? FallbackPanel;
    return <Panel />;
}
