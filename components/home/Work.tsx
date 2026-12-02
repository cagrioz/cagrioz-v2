import Image from 'next/image';
import { engagements, oneOffClients, oneOffNote } from '../../data/experience';
import SectionHeader from '../ui/SectionHeader';
import TechIcon from '../ui/TechIcon';
import Reveal from '../ui/Reveal';

export default function Work() {
    return (
        <section id="experience" className="py-20 md:py-28 bg-paper-sunk scroll-mt-20">
            <div className="shell">
                <SectionHeader
                    label="Professional experience"
                    title="I drop into live products and ship fast."
                    lead="Long-running product and growth engineering with international teams and founders — the high-ownership side of joining an existing codebase."
                />

                <div className="mt-14 md:mt-20 space-y-5">
                    {engagements.map((e) => {
                        const isIcon = e.name === 'Parrot AI';
                        return (
                            <Reveal
                                as="article"
                                key={e.name}
                                className="card p-7 md:p-10 grid md:grid-cols-[minmax(0,0.9fr)_2fr] gap-8 md:gap-14"
                            >
                                <div>
                                    <div className="flex items-center gap-2.5 h-9">
                                        {e.logo && (
                                            <Image
                                                src={e.logo}
                                                alt={e.name}
                                                width={e.logoWidth ?? 96}
                                                height={e.logoHeight ?? 32}
                                                unoptimized
                                                style={{ height: isIcon ? 30 : 28, width: 'auto' }}
                                            />
                                        )}
                                        {(isIcon || !e.logo) && (
                                            <span className="font-display text-xl font-semibold text-ink">{e.name}</span>
                                        )}
                                    </div>
                                    <p className="mt-4 text-sm font-medium text-ink">{e.role}</p>
                                    <p className="mt-1 font-mono text-xs text-ink-muted">{e.period}</p>

                                    {(e.subLogos || e.brands) && (
                                        <div className="mt-6 pt-5 border-t border-line">
                                            <p className="eyebrow mb-3.5 !text-[0.62rem]">Brands</p>
                                            <div className="flex flex-wrap items-center gap-x-5 gap-y-3.5">
                                                {e.subLogos?.map((s) => (
                                                    <Image
                                                        key={s.name}
                                                        src={s.src}
                                                        alt={s.name}
                                                        width={s.w}
                                                        height={s.h}
                                                        unoptimized
                                                        title={s.name}
                                                        className="opacity-55 transition-opacity duration-300 hover:opacity-80"
                                                        style={{
                                                            height: 17,
                                                            width: 'auto',
                                                            maxWidth: 82,
                                                            objectFit: 'contain',
                                                            filter: 'brightness(0)',
                                                        }}
                                                    />
                                                ))}
                                                {e.brands?.map((b) => (
                                                    <span key={b} className="text-sm text-ink-muted">
                                                        {b}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <p className="text-ink-body leading-relaxed max-w-prose">{e.summary}</p>
                                    <ul className="mt-6 space-y-3.5 max-w-prose">
                                        {e.contributions.map((c, j) => (
                                            <li
                                                key={j}
                                                className="flex gap-3 text-[0.95rem] text-ink-body leading-relaxed"
                                            >
                                                <span className="mt-1.5 shrink-0 text-flame">
                                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                        <path d="M20 6 9 17l-5-5" />
                                                    </svg>
                                                </span>
                                                <span>{c}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <ul className="mt-6 flex flex-wrap gap-2">
                                        {e.tech.map((t) => (
                                            <li key={t} className="chip gap-1.5">
                                                <TechIcon name={t} size={13} />
                                                {t}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                {/* The long tail: one-off client builds that never get their own card. */}
                <Reveal as="article" className="card mt-5 p-7 md:p-10 grid md:grid-cols-[minmax(0,0.9fr)_2fr] gap-8 md:gap-14">
                    <div>
                        <div className="flex items-center gap-2.5 h-9">
                            <span className="font-display text-xl font-semibold text-ink">
                                Independent client work
                            </span>
                        </div>
                        <p className="mt-4 text-sm font-medium text-ink">
                            Freelance Product Engineer — Top Rated Plus
                        </p>
                        <p className="mt-1 font-mono text-xs text-ink-muted">2019 — present</p>
                    </div>

                    <div>
                        <p className="text-ink-body leading-relaxed max-w-prose">{oneOffNote}</p>

                        <div className="mt-7 pt-6 border-t border-line">
                            <p className="eyebrow mb-4 !text-[0.62rem]">Brands &amp; products</p>
                            <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
                                {oneOffClients.map((c) => (
                                    <div key={c.name} className="flex h-6 items-center" title={c.name}>
                                        <Image
                                            src={c.src}
                                            alt={c.name}
                                            width={c.w}
                                            height={c.h}
                                            unoptimized
                                            className="opacity-55 transition-opacity duration-300 hover:opacity-80"
                                            style={{
                                                height: c.box,
                                                width: 'auto',
                                                maxWidth: c.maxW,
                                                objectFit: 'contain',
                                                filter: c.tile ? undefined : 'brightness(0)',
                                            }}
                                        />
                                    </div>
                                ))}
                                <span className="font-mono text-xs text-ink-muted">+ many more</span>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
