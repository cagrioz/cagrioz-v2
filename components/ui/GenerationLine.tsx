import { useEffect, useRef, useState } from 'react';

const CORAL = '#D97757';

const LINES = [
    'prompt contracts that never break the UI',
    'retrieval, agents, streaming — wired end to end',
    'shipped, metered, and paying for itself',
];

const lineAt = (i: number) => LINES[i] ?? '';

const TYPE_MS = 26;
const DELETE_MS = 14;
const HOLD_MS = 1900;

/**
 * A line of text that streams in like model output. Server-renders the first
 * phrase in full (no layout flash, readable with JS off) and only starts the
 * type/delete cycle after mount. Frozen under prefers-reduced-motion.
 */
export default function GenerationLine({ className = '' }: { className?: string }) {
    const [text, setText] = useState(lineAt(0));
    const [live, setLive] = useState(false);
    const state = useRef({ line: 0, chars: lineAt(0).length, deleting: true });

    useEffect(() => {
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        setLive(true);

        let timer: ReturnType<typeof setTimeout>;
        const tick = () => {
            const s = state.current;
            const full = lineAt(s.line);

            if (s.deleting) {
                s.chars -= 1;
                if (s.chars <= 0) {
                    s.deleting = false;
                    s.line = (s.line + 1) % LINES.length;
                }
            } else {
                s.chars += 1;
            }

            setText(lineAt(s.line).slice(0, Math.max(0, s.chars)));

            const done = !s.deleting && s.chars >= full.length;
            if (done) s.deleting = true;
            timer = setTimeout(tick, done ? HOLD_MS : s.deleting ? DELETE_MS : TYPE_MS);
        };

        timer = setTimeout(tick, HOLD_MS);
        return () => clearTimeout(timer);
    }, []);

    return (
        <span
            className={`inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-paper-raised py-1.5 pl-2 pr-3.5 shadow-soft ${className}`}
        >
            <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
                <span
                    className="absolute inset-0 rounded-full blur-[6px]"
                    style={{ background: CORAL, opacity: 0.35 }}
                    aria-hidden="true"
                />
                <svg
                    viewBox="0 0 24 24"
                    className="relative h-4 w-4 animate-[spin_9s_linear_infinite]"
                    aria-hidden="true"
                >
                    <g fill={CORAL}>
                        {Array.from({ length: 12 }).map((_, i) => (
                            <rect
                                key={i}
                                x="11.1"
                                y={i % 2 === 0 ? 1.5 : 3.6}
                                width="1.8"
                                height={i % 2 === 0 ? 8.7 : 6.6}
                                rx=".9"
                                transform={`rotate(${i * 30} 12 12)`}
                            />
                        ))}
                    </g>
                </svg>
            </span>
            <span className="min-w-0 truncate font-mono text-[0.74rem] text-ink-muted">
                {text}
                {live && (
                    <span
                        className="ml-[2px] inline-block h-[0.95em] w-[2px] translate-y-[0.15em] animate-caret"
                        style={{ background: CORAL }}
                        aria-hidden="true"
                    />
                )}
            </span>
        </span>
    );
}
