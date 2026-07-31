import { useEffect, useRef, useState } from 'react';
import { climb } from '../../data/experience';
import useScrollProgress from '../../lib/useScrollProgress';
import Reveal from '../ui/Reveal';
import { ArrowUpRight } from '../ui/Icon';

const RAIL = 'left-[1.375rem] sm:left-[7.875rem]';
// Six plateaus, one per step — the summit (2026) on the left, base camp (2017) on the right.
const RIDGE = 'M0 8 H24 L38 20 H60 L74 30 H98 L112 39 H134 L148 47 H170 L184 54 H208';
const CLIMBED = 'linear-gradient(180deg, #22d3ee 0%, #6366f1 55%, #8b5cf6 100%)';
const UNCLIMBED = 'repeating-linear-gradient(to bottom, rgba(15,23,42,0.22) 0 4px, transparent 4px 10px)';

export default function Timeline() {
    const listRef = useRef<HTMLOListElement>(null);
    const badgeRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const [marks, setMarks] = useState<number[]>([]);
    // 0.85 = a step is earned as soon as its badge reaches the lower edge of the
    // viewport, so short (mobile) viewports never sit on a row of blank content.
    const progress = useScrollProgress(listRef, { line: 0.85 });

    // Where each badge sits along the rail (0 → 1). Re-measured whenever the
    // list reflows, so the fill always ignites badges at the right moment.
    useEffect(() => {
        const list = listRef.current;
        if (!list) return;
        const measure = () => {
            const h = list.offsetHeight || 1;
            const next = badgeRefs.current.map((b) => (b ? (b.offsetTop + b.offsetHeight / 2) / h : 1));
            setMarks((prev) =>
                prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next,
            );
        };
        measure();
        if (typeof ResizeObserver === 'undefined') {
            window.addEventListener('resize', measure);
            return () => window.removeEventListener('resize', measure);
        }
        const ro = new ResizeObserver(measure);
        ro.observe(list);
        return () => ro.disconnect();
    }, []);

    // The rail runs badge-centre to badge-centre, not edge to edge.
    const first = marks[0] ?? 0;
    const last = marks[marks.length - 1] ?? 1;
    const span = Math.max(last - first, 0.0001);
    const climbed = Math.min(1, Math.max(0, (progress - first) / span));
    const reached = marks.filter((m) => progress >= m).length;
    const total = climb.length;

    return (
        <section className="py-20 md:py-28">
            <div className="shell">
                <div className="grid lg:grid-cols-[0.8fr_2fr] gap-12 lg:gap-16">
                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <Reveal>
                            <div className="flex items-center gap-3">
                                <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                                <span className="eyebrow">The climb</span>
                            </div>
                            <h2 className="mt-5 font-display text-display-sm text-ink">
                                9 years, <span className="accent-italic text-gradient">latest first</span>.
                            </h2>
                            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
                                Scroll down to travel back — through every engagement to 2017, where the fundamentals
                                come from.
                            </p>

                            {/* Live altitude readout: badges light up as the rail fills. */}
                            <div className="mt-9 max-w-[13rem]">
                                <div className="flex items-baseline gap-2">
                                    <span className="font-display text-3xl tabular-nums text-ink">
                                        {String(reached).padStart(2, '0')}
                                    </span>
                                    <span className="font-mono text-xs text-ink-muted">
                                        / {String(total).padStart(2, '0')} steps
                                    </span>
                                </div>
                                <svg
                                    viewBox="0 0 208 64"
                                    className="mt-4 w-full overflow-visible"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <defs>
                                        <linearGradient id="ridgeGrad" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stopColor="#22d3ee" />
                                            <stop offset="55%" stopColor="#6366f1" />
                                            <stop offset="100%" stopColor="#8b5cf6" />
                                        </linearGradient>
                                        <clipPath id="ridgeClip">
                                            <rect x="0" y="-4" width={208 * climbed} height="72" />
                                        </clipPath>
                                    </defs>
                                    {/* the ridge still ahead */}
                                    <path
                                        d={RIDGE}
                                        stroke="rgba(15,23,42,0.16)"
                                        strokeWidth="1.5"
                                        strokeLinejoin="round"
                                        strokeDasharray="3 5"
                                    />
                                    {/* the ground already covered */}
                                    <g clipPath="url(#ridgeClip)">
                                        <path d={`${RIDGE} V64 H0 Z`} fill="url(#ridgeGrad)" opacity="0.16" />
                                        <path
                                            d={RIDGE}
                                            stroke="url(#ridgeGrad)"
                                            strokeWidth="2"
                                            strokeLinejoin="round"
                                            strokeLinecap="round"
                                        />
                                    </g>
                                </svg>
                                <div className="mt-2.5 flex justify-between font-mono text-[0.66rem] uppercase tracking-label text-ink-muted">
                                    <span>2026</span>
                                    <span>2017</span>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <ol ref={listRef} className="relative">
                        {/* the path still ahead */}
                        <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute ${RAIL} w-px`}
                            style={{ top: `${first * 100}%`, height: `${span * 100}%`, backgroundImage: UNCLIMBED }}
                        />
                        {/* the path already climbed */}
                        <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute ${RAIL} w-[2px] -translate-x-[0.5px] rounded-full`}
                            style={{
                                top: `${first * 100}%`,
                                height: `${climbed * span * 100}%`,
                                backgroundImage: CLIMBED,
                            }}
                        />
                        {/* the climber */}
                        <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute ${RAIL} h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-indigo shadow-glow transition-opacity duration-500`}
                            style={{
                                top: `${(first + climbed * span) * 100}%`,
                                opacity: climbed > 0.01 && climbed < 0.99 ? 1 : 0,
                            }}
                        >
                            <span className="absolute -inset-1.5 rounded-full bg-brand-indigo/25 animate-pulseDot" />
                            {/* trail left behind the head */}
                            <span className="absolute bottom-full left-1/2 h-16 w-px -translate-x-1/2 bg-gradient-to-t from-brand-indigo/70 to-transparent" />
                        </span>

                        {climb.map((step, i) => {
                            const mark = marks[i];
                            const lit = mark !== undefined && progress >= mark;
                            const level = String(total - i).padStart(2, '0');
                            return (
                                <li
                                    key={`${step.org}-${step.period}`}
                                    className="grid grid-cols-[2.75rem_1fr] gap-x-4 sm:grid-cols-[5rem_2.75rem_1fr] sm:gap-x-6"
                                >
                                    <p
                                        className={`hidden sm:block pt-[0.85rem] text-right font-mono text-xs transition-colors duration-500 ${
                                            lit ? 'text-ink' : 'text-ink-muted/60'
                                        }`}
                                    >
                                        {step.period}
                                    </p>

                                    <div
                                        className="flex justify-center"
                                        ref={(el) => {
                                            badgeRefs.current[i] = el;
                                        }}
                                    >
                                        <span className="relative grid h-11 w-11 place-items-center">
                                            {/* shockwave, fired once the rail reaches the badge */}
                                            {lit && (
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute inset-0 rounded-full bg-brand-indigo/45 animate-ignite"
                                                />
                                            )}
                                            <span
                                                className={`relative grid h-11 w-11 place-items-center rounded-full border font-mono text-[0.68rem] tabular-nums transition-all duration-700 ease-editorial ${
                                                    lit
                                                        ? 'scale-100 border-transparent text-white shadow-glow'
                                                        : 'scale-[0.82] border-line bg-paper-raised text-ink-muted'
                                                }`}
                                                style={lit ? { backgroundImage: CLIMBED } : undefined}
                                            >
                                                {level}
                                            </span>
                                        </span>
                                    </div>

                                    {/* content rides the rail: it arrives as the badge ignites */}
                                    <div
                                        className={`pt-1.5 transition-all duration-700 ease-editorial sm:pt-2 ${
                                            i === total - 1 ? 'pb-1' : 'pb-11 sm:pb-16'
                                        } ${lit ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0 sm:translate-x-4'}`}
                                        style={{ transitionDelay: lit ? '110ms' : '0ms' }}
                                    >
                                        <p className="sm:hidden font-mono text-xs text-ink-muted">{step.period}</p>
                                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-0">
                                            <h3 className="font-display text-xl text-ink">{step.org}</h3>
                                            {step.url && (
                                                <a
                                                    href={step.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-ink-muted transition-colors hover:text-flame"
                                                    aria-label={`${step.org} (opens in new tab)`}
                                                >
                                                    <ArrowUpRight size={13} />
                                                </a>
                                            )}
                                            {step.tag && (
                                                <span
                                                    className={`chip !px-2.5 !py-1 !text-[0.62rem] uppercase !tracking-label transition-colors duration-500 ${
                                                        lit ? '!border-[color:rgba(99,102,241,0.4)] !text-flame-ink' : ''
                                                    }`}
                                                >
                                                    {step.tag}
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-1.5 text-sm text-ink-muted">{step.role}</p>
                                        <p className="mt-3 max-w-prose text-[0.95rem] leading-relaxed text-ink-body">
                                            {step.note}
                                        </p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}
