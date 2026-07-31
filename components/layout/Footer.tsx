import { site, socials } from '../../data/site';
import { SocialIcon } from '../ui/Icon';

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="bg-noir text-bone">
            <div className="shell py-16 md:py-20">
                <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
                    <div>
                        <p className="eyebrow !text-bone-muted">Let’s build something</p>
                        <a
                            href={`mailto:${site.email}`}
                            className="mt-4 block font-display text-display-sm md:text-display-md text-bone hover:text-white transition-colors break-words"
                        >
                            {site.email}
                        </a>
                        <p className="mt-4 text-bone-muted max-w-prose">
                            Product engineer working across frontend, full-stack, and applied AI — from first concept to
                            production polish.
                        </p>
                    </div>

                    <ul className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
                        {socials.map((s) => (
                            <li key={s.kind}>
                                <a
                                    href={s.href}
                                    target={s.kind === 'email' ? undefined : '_blank'}
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-bone-muted hover:text-bone transition-colors"
                                >
                                    <SocialIcon name={s.kind} size={16} />
                                    <span className="text-sm">{s.label}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-14 pt-6 border-t border-bone-line flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-bone-muted">
                    <span>
                        © {year} {site.fullName}
                    </span>
                    <span className="font-mono text-xs">
                        {site.location} · Built with Next.js &amp; TypeScript
                    </span>
                </div>
            </div>
        </footer>
    );
}
