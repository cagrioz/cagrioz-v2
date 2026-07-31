import Image from 'next/image';
import type { Product } from '../../data/types';
import { ArrowUpRight } from '../ui/Icon';
import TechIcon from '../ui/TechIcon';
import QwisprVisual from './QwisprVisual';
import Reveal from '../ui/Reveal';

const HOVER = 'transition-transform duration-500 ease-editorial group-hover:-translate-y-1.5 group-hover:shadow-glow';

function Dots() {
    return (
        <span className="flex items-center gap-1.5" aria-hidden="true">
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                <span key={c} className="h-2.5 w-2.5 rounded-full opacity-70" style={{ backgroundColor: c }} />
            ))}
        </span>
    );
}

function Visual({ product }: { product: Product }) {
    if (product.coverKind === 'qwispr') {
        return (
            <div className={`transition-transform duration-500 ease-editorial group-hover:-translate-y-1.5`}>
                <QwisprVisual />
            </div>
        );
    }
    const shot = product.cover;
    if (!shot) return null;

    // Self-contained cover card (own mockup + branding) → render flush, no chrome.
    if (product.coverKind === 'cover') {
        return (
            <figure className={`relative overflow-hidden rounded-3xl border border-line shadow-lift ${HOVER}`}>
                <div className="relative aspect-[4/3]">
                    <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        className="object-cover"
                    />
                </div>
            </figure>
        );
    }

    // App screenshots → mac browser window frame.
    if (shot.dark) {
        return (
            <figure className={`relative rounded-2xl overflow-hidden border border-bone-line shadow-lift bg-noir ${HOVER}`}>
                <div className="flex items-center gap-3 h-9 px-4 border-b border-bone-line bg-noir-raised">
                    <Dots />
                    <span className="mx-auto font-mono text-[0.68rem] text-bone-muted">{product.urlLabel}</span>
                </div>
                <div className="relative aspect-[16/10]">
                    <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        className="object-cover object-top"
                    />
                </div>
            </figure>
        );
    }

    // Phone / graphic mockups → tinted panel so it never reads as empty.
    return (
        <figure
            className={`relative rounded-4xl overflow-hidden border border-line shadow-lift ${HOVER}`}
            style={{ background: `linear-gradient(155deg, ${product.accent}1f, ${product.accent}08 40%, transparent)` }}
        >
            <div className="relative aspect-[16/11] p-6 sm:p-8">
                <div className="relative h-full w-full">
                    <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        className="object-contain"
                    />
                </div>
            </div>
        </figure>
    );
}

export default function ProductBlock({ product, index }: { product: Product; index: number }) {
    const visualFirst = index % 2 === 1;

    return (
        <article id={product.slug} className="scroll-mt-24 group" style={{ ['--accent' as string]: product.accent }}>
            {/* the visual always takes the wider column, whichever side it sits on */}
            <div
                className={`grid items-center gap-8 lg:gap-14 ${
                    visualFirst ? 'lg:grid-cols-[1.18fr_0.82fr]' : 'lg:grid-cols-[0.82fr_1.18fr]'
                }`}
            >
                {/* text */}
                <Reveal className={visualFirst ? 'lg:order-2' : ''}>
                    <div className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: product.accent }} />
                        <p className="eyebrow">{product.category}</p>
                    </div>
                    <h3 className="mt-4 font-display text-display-md text-ink">{product.name}</h3>
                    <p className="mt-4 text-lg md:text-xl leading-relaxed text-ink-body max-w-md">{product.short}</p>

                    <p className="mt-5 text-sm text-ink-muted">
                        <span className="text-ink-body">{product.role}</span> · {product.period}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology">
                        {product.tech.slice(0, 6).map((t) => (
                            <li key={t} className="chip gap-1.5">
                                <TechIcon name={t} size={13} />
                                {t}
                            </li>
                        ))}
                    </ul>

                    {product.url && (
                        <div className="mt-7">
                            <a
                                href={product.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ulink"
                                style={{ color: product.accent }}
                            >
                                {product.urlLabel ?? 'Visit live'}
                                <ArrowUpRight size={15} />
                            </a>
                        </div>
                    )}
                </Reveal>

                {/* visual */}
                <Reveal delay={80} className={visualFirst ? 'lg:order-1' : ''}>
                    <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative block"
                        aria-label={`${product.name} — open the live site`}
                    >
                        <div
                            className="ambient"
                            style={{ inset: '6% 4%', opacity: 0.3, background: `radial-gradient(circle at 50% 40%, ${product.accent}, transparent 68%)` }}
                            aria-hidden="true"
                        />
                        <Visual product={product} />
                    </a>
                </Reveal>
            </div>
        </article>
    );
}
