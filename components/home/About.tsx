import Image from 'next/image';
import { Fragment, useRef, type CSSProperties, type ReactNode } from 'react';
import useScrollProgress from '../../lib/useScrollProgress';
import Reveal from '../ui/Reveal';

/** Small hand-drawn glyphs — crisper and more on-brand than emoji at this size. */
const icons: Record<string, ReactNode> = {
    basketball: (
        <>
            <circle cx="12" cy="12" r="9.4" />
            <path d="M2.6 12h18.8M12 2.6v18.8" />
            <path d="M5.3 5.3c3.6 3.6 3.6 9.8 0 13.4M18.7 5.3c-3.6 3.6-3.6 9.8 0 13.4" />
        </>
    ),
    music: (
        <>
            <path d="M3.6 15.4v-3a8.4 8.4 0 0 1 16.8 0v3" />
            <path d="M6.4 13.6H4.8a1.2 1.2 0 0 0-1.2 1.2v3.4a1.2 1.2 0 0 0 1.2 1.2h1.6a1.2 1.2 0 0 0 1.2-1.2v-3.4a1.2 1.2 0 0 0-1.2-1.2ZM19.2 13.6h-1.6a1.2 1.2 0 0 0-1.2 1.2v3.4a1.2 1.2 0 0 0 1.2 1.2h1.6a1.2 1.2 0 0 0 1.2-1.2v-3.4a1.2 1.2 0 0 0-1.2-1.2Z" />
        </>
    ),
    shipping: (
        <>
            <path d="M12 2.4c3.4 2.2 5.2 5.8 5.2 9.6l-2.4 3.2H9.2L6.8 12c0-3.8 1.8-7.4 5.2-9.6Z" />
            <circle cx="12" cy="10" r="1.9" />
            <path d="M9.2 15.2 7 17.4l1.6 1.6M14.8 15.2 17 17.4l-1.6 1.6" />
        </>
    ),
};

const facts: { label: string; icon: keyof typeof icons; color: string; tint: string }[] = [
    { label: 'Basketball', icon: 'basketball', color: '#F97316', tint: 'rgba(249,115,22,0.14)' },
    { label: 'Deep-focus music', icon: 'music', color: '#8B5CF6', tint: 'rgba(139,92,246,0.14)' },
    { label: 'Always shipping', icon: 'shipping', color: '#10B981', tint: 'rgba(16,185,129,0.14)' },
];

/** Said to myself far more often than to anyone else. */
const CREED = 'The rep you don’t feel like doing is the one that counts.';

export default function About() {
    const collageRef = useRef<HTMLDivElement>(null);
    // 0.5 = neutral, so reduced-motion visitors get a perfectly still collage.
    const p = (useScrollProgress(collageRef, { line: 0.5, reduced: 0.5 }) - 0.5) * 2;

    return (
        <section id="about" className="relative overflow-hidden py-20 md:py-28 scroll-mt-20">
            <div
                className="ambient"
                style={{ top: '20%', right: '-8rem', width: '32rem', height: '32rem', opacity: 0.3, background: 'radial-gradient(circle, #22d3ee, transparent 65%)' }}
                aria-hidden="true"
            />
            <div className="shell relative z-10">
                <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-14 lg:gap-20 items-center">
                    <Reveal>
                        <div className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                            <span className="eyebrow">Off the clock</span>
                        </div>
                        <h2 className="mt-5 font-display text-display-md text-ink text-balance">
                            Competitive on the court, <span className="accent-italic text-ink-accent">obsessive</span> about
                            the details.
                        </h2>

                        <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-body">
                            I grew up playing basketball and it stuck — the competitiveness, the reps, the wanting to
                            win. Products get the same treatment: I care whether the thing we shipped actually works,
                            and I keep pushing on the details until it does.
                        </p>

                        <blockquote className="relative mt-8 pl-6">
                            <span
                                aria-hidden="true"
                                className="absolute bottom-0 left-0 top-0 w-[3px] origin-top scale-y-0 rounded-full transition-transform duration-[1100ms] ease-editorial [.is-visible_&]:scale-y-100"
                                style={{ backgroundImage: 'linear-gradient(180deg,#22d3ee,#6366f1 50%,#f97316)' }}
                            />
                            <p className="eyebrow !text-[0.66rem]">The standard</p>
                            <p className="mt-2.5 font-display text-[1.6rem] font-medium leading-snug text-ink">
                                {CREED.split(' ').map((word, i) => (
                                    <Fragment key={`${word}-${i}`}>
                                        {i > 0 && ' '}
                                        <span
                                            className="inline-block translate-y-2 opacity-0 transition-all duration-500 ease-editorial [.is-visible_&]:translate-y-0 [.is-visible_&]:opacity-100"
                                            style={{ transitionDelay: `${180 + i * 55}ms` }}
                                        >
                                            {word}
                                        </span>
                                    </Fragment>
                                ))}
                            </p>
                        </blockquote>

                        <p className="mt-6 max-w-prose leading-relaxed text-ink-body">
                            Warm, direct, easy to work with — and I keep ambitious company: founders and builders with
                            big ideas.
                        </p>

                        <ul className="mt-8 flex flex-wrap gap-2.5">
                            {facts.map((f) => (
                                <li
                                    key={f.label}
                                    className="chip gap-2 !py-1.5 !pl-1.5 !pr-4 transition-colors duration-300 hover:!border-[color:var(--fact)]"
                                    style={{ '--fact': f.color } as CSSProperties}
                                >
                                    <span
                                        className="grid h-7 w-7 place-items-center rounded-full"
                                        style={{ backgroundColor: f.tint, color: f.color }}
                                    >
                                        <svg
                                            width="15"
                                            height="15"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            {icons[f.icon]}
                                        </svg>
                                    </span>
                                    {f.label}
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    <Reveal delay={80}>
                        <div
                            ref={collageRef}
                            className="group relative mx-auto aspect-[4/5] w-full max-w-[30rem] lg:ml-auto lg:mr-0"
                        >
                            {/* tall frame: the game itself */}
                            <figure
                                className="absolute right-0 top-0 h-[86%] w-[68%] overflow-hidden rounded-[1.75rem] border border-line shadow-lift"
                                style={{ transform: `translate3d(0, ${p * -16}px, 0)` }}
                            >
                                <Image
                                    src="/media/me/court-2.jpg"
                                    alt="Cagri bringing the ball up on an outdoor court in Izmir"
                                    fill
                                    sizes="(max-width: 1024px) 62vw, 22vw"
                                    className="object-cover object-[55%_center] transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                                />
                                <div
                                    className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-noir/70 to-transparent"
                                    aria-hidden="true"
                                />
                                <figcaption className="absolute right-4 top-3.5 font-mono text-[0.66rem] uppercase tracking-label text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.55)]">
                                    Pickup runs
                                </figcaption>
                            </figure>

                            {/* square frame: overlapping, tilted, the one that catches the eye */}
                            <div
                                className="absolute bottom-0 left-0 h-[46%] w-[54%]"
                                style={{ transform: `translate3d(0, ${p * 20}px, 0)` }}
                            >
                                <figure className="relative h-full w-full -rotate-3 overflow-hidden rounded-[1.5rem] shadow-lift ring-[6px] ring-paper transition-transform duration-700 ease-editorial group-hover:rotate-0">
                                    <Image
                                        src="/media/me/court-1.jpg"
                                        alt="Lining up a shot"
                                        fill
                                        sizes="(max-width: 1024px) 48vw, 17vw"
                                        className="scale-[1.22] object-cover object-[56%_45%] brightness-[1.08] transition-transform duration-700 ease-editorial group-hover:scale-[1.28]"
                                    />
                                </figure>
                            </div>

                            {/* name plate, floating into the empty top-left */}
                            <div
                                className="card absolute left-0 top-[7%] flex items-center gap-3 !rounded-2xl px-3 py-2.5"
                                style={{ transform: `translate3d(0, ${p * -8}px, 0)` }}
                            >
                                <Image
                                    src="/media/me/headshot.jpg"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                                />
                                <div>
                                    <p className="whitespace-nowrap text-[0.82rem] font-medium leading-tight text-ink">
                                        Cagri Ozarpaci
                                    </p>
                                    <p className="whitespace-nowrap font-mono text-[0.62rem] leading-tight text-ink-muted">
                                        İzmir, Turkey
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
