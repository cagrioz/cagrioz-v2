import { site, socials } from '../../data/site';
import { SocialIcon } from '../ui/Icon';

export default function Footer() {
    return (
        <footer className="bg-noir text-bone">
            <div className="shell">
                <div className="py-9 border-t border-bone-line flex flex-wrap justify-between items-center gap-5 text-sm text-bone-muted">
                    <span>
                        © {new Date().getFullYear()} {site.name} · Izmir, Turkey
                    </span>
                    <ul className="flex flex-wrap gap-x-6 gap-y-4">
                        {socials.map(({ kind, label, href }) => (
                            <li key={kind}>
                                <a
                                    href={href}
                                    target={kind === 'email' ? undefined : '_blank'}
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                                >
                                    <SocialIcon name={kind} size={16} />
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
}
