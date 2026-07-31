import { reviews, type Review } from '../../data/reviews';
import { site } from '../../data/site';
import Marquee from '../ui/Marquee';
import Reveal from '../ui/Reveal';
import { SocialIcon } from '../ui/Icon';

function Stars() {
    return (
        <div className="flex gap-0.5" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#6366f1" aria-hidden="true">
                    <path d="m12 17.27 5.18 3.13-1.37-5.9 4.58-3.96-6.03-.52L12 4.5 9.66 10.02l-6.03.52 4.58 3.96-1.37 5.9z" />
                </svg>
            ))}
        </div>
    );
}

function ReviewCard({ r }: { r: Review }) {
    return (
        <figure className="card w-[300px] sm:w-[360px] shrink-0 p-6 flex flex-col gap-4 whitespace-normal">
            <div className="flex items-center justify-between">
                <Stars />
                <span className="inline-flex items-center gap-1.5 text-[0.68rem] text-ink-muted">
                    <SocialIcon name="upwork" size={13} /> Verified
                </span>
            </div>
            <blockquote className="text-ink-body leading-relaxed text-[0.95rem]">“{r.quote}”</blockquote>
            <figcaption className="mt-auto flex items-center gap-3 pt-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-grad text-white text-xs font-semibold">
                    {r.initials}
                </span>
                <span>
                    <span className="block text-sm font-medium text-ink">{r.name}</span>
                    <span className="block text-xs text-ink-muted">{r.role}</span>
                </span>
            </figcaption>
        </figure>
    );
}

export default function Reviews() {
    const rowA = reviews.slice(0, 5);
    const rowB = reviews.slice(5);
    return (
        <section id="reviews" className="py-20 md:py-28 bg-paper-sunk scroll-mt-20 overflow-hidden">
            <div className="shell">
                <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                            <span className="eyebrow">Reviews</span>
                        </div>
                        <h2 className="mt-5 font-display text-display-md text-ink">
                            Clients keep coming <span className="accent-italic text-gradient">back</span>.
                        </h2>
                    </div>
                    <a
                        href={site.upwork.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-4 card px-5 py-3 shrink-0 hover:shadow-lift transition-shadow"
                    >
                        <span className="flex items-center gap-1.5">
                            <SocialIcon name="upwork" size={18} />
                            <span className="text-sm font-semibold text-ink">Top Rated Plus</span>
                        </span>
                        <span className="h-6 w-px bg-line-strong" />
                        <span className="text-sm text-ink-body">
                            <span className="font-medium text-flame-ink">5.0</span> ★ · 100% Job Success
                        </span>
                    </a>
                </Reveal>
            </div>

            <div className="mt-14 flex flex-col gap-5">
                <Marquee duration={55} gap="1.25rem">
                    {rowA.map((r) => (
                        <ReviewCard key={r.name + r.quote.slice(0, 8)} r={r} />
                    ))}
                </Marquee>
                <Marquee duration={55} gap="1.25rem" reverse>
                    {rowB.map((r) => (
                        <ReviewCard key={r.name + r.quote.slice(0, 8)} r={r} />
                    ))}
                </Marquee>
            </div>
        </section>
    );
}
