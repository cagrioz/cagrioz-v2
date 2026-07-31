import Image from 'next/image';
import { site } from '../../data/site';
import { ArrowUpRight } from '../ui/Icon';
import ClaudeCode from '../ui/ClaudeCode';
import TopRatedBadge from '../ui/TopRatedBadge';

export default function Hero() {
    return (
        <section className="relative overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
            {/* one quiet wash instead of competing blobs */}
            <div
                className="ambient"
                style={{
                    top: '-16rem',
                    left: '-6rem',
                    width: '52rem',
                    height: '36rem',
                    opacity: 0.22,
                    background: 'radial-gradient(circle at 40% 50%, #6366f1, transparent 62%)',
                }}
                aria-hidden="true"
            />

            <div className="shell relative z-10">
                <div className="grid lg:grid-cols-[1.4fr_0.6fr] gap-12 lg:gap-16 items-center">
                    <div>
                        <p className="eyebrow flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <span className="relative flex h-2 w-2" aria-hidden="true">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            {site.availability}
                            <span className="text-line-strong">·</span>
                            Izmir · Remote
                        </p>

                        <p className="mt-7 font-mono text-sm text-ink-muted">Hi, I&apos;m Cagri —</p>
                        <h1 className="mt-3 font-display font-medium text-display-lg text-ink max-w-[13ch]">
                            I build AI products people <span className="accent-italic text-gradient">actually</span> use.
                        </h1>

                        <p className="mt-6 text-lg leading-relaxed text-ink-body max-w-lg">
                            Full-stack AI engineer — React, React Native, and AI products, built end to end. 9 years
                            shipping for startups and founders.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a href="#products" className="btn btn-primary">
                                See the work
                                <ArrowUpRight size={16} />
                            </a>
                            <a href="#contact" className="btn btn-ghost">
                                Contact me
                            </a>
                        </div>

                        <div className="mt-10 max-w-xl border-t border-line pt-7">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
                                <TopRatedBadge />
                                <span className="hidden sm:block h-9 w-px shrink-0 bg-line" aria-hidden="true" />
                                <ClaudeCode />
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto lg:ml-auto w-full max-w-[260px]">
                        <div className="relative aspect-[4/5] rounded-4xl overflow-hidden border border-line shadow-lift bg-paper-raised">
                            <Image
                                src="/media/me/headshot.jpg"
                                alt="Cagri Ozarpaci"
                                fill
                                priority
                                sizes="(max-width: 1024px) 60vw, 24vw"
                                className="object-cover object-center"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
