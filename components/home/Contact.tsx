import { site } from '../../data/site';
import Reveal from '../ui/Reveal';
import { ArrowUpRight, SocialIcon } from '../ui/Icon';

export default function Contact() {
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-noir text-bone py-24 md:py-32 scroll-mt-20"
        >
            <div
                className="ambient animate-drift"
                style={{ top: '-6rem', left: '10%', width: '34rem', height: '30rem', opacity: 0.4, background: 'radial-gradient(circle, #22d3ee, transparent 65%)' }}
                aria-hidden="true"
            />
            <div
                className="ambient animate-drift"
                style={{ bottom: '-8rem', right: '8%', width: '38rem', height: '32rem', opacity: 0.4, background: 'radial-gradient(circle, #8b5cf6, transparent 65%)', animationDelay: '3s' }}
                aria-hidden="true"
            />
            <div className="shell relative z-10">
                <Reveal className="max-w-3xl mx-auto text-center">
                    <span className="inline-flex items-center gap-2.5 rounded-full border border-bone-line bg-white/5 px-4 py-1.5">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        <span className="eyebrow !text-bone-muted">{site.availability}</span>
                    </span>

                    <h2 className="mt-7 font-display text-display-lg text-bone text-balance">
                        Let&apos;s build something people <span className="accent-italic text-gradient">actually</span>{' '}
                        use.
                    </h2>
                    <p className="mt-6 text-lg md:text-xl text-bone-muted leading-relaxed max-w-2xl mx-auto">
                        New AI product from scratch, or an existing one that needs to get better — I take on a few
                        engagements at a time. If that&apos;s you, let&apos;s talk.
                    </p>

                    <div className="mt-9 flex flex-wrap justify-center items-center gap-3">
                        <a href={`mailto:${site.email}`} className="btn btn-primary">
                            {site.email}
                            <ArrowUpRight size={16} />
                        </a>
                        <a
                            href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-dark"
                        >
                            <SocialIcon name="whatsapp" size={16} />
                            WhatsApp
                        </a>
                    </div>

                    <div className="mt-10 flex justify-center items-center gap-6">
                        {[
                            { kind: 'github', href: 'https://github.com/cagrioz' },
                            { kind: 'linkedin', href: 'https://www.linkedin.com/in/cagrioz' },
                            { kind: 'upwork', href: site.upwork.url },
                            { kind: 'x', href: 'https://twitter.com/cagrioz30' },
                        ].map((s) => (
                            <a
                                key={s.kind}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={s.kind}
                                className="text-bone-muted hover:text-bone transition-colors"
                            >
                                <SocialIcon name={s.kind} size={20} />
                            </a>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
