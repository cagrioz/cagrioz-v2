import { useEffect, useState } from 'react';
import { site } from '../../data/site';

export default function CopyEmail({ className = '' }: { className?: string }) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return;
        const id = setTimeout(() => setCopied(false), 1800);
        return () => clearTimeout(id);
    }, [copied]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
        } catch {
            window.location.href = `mailto:${site.email}`;
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            className={`btn btn-ghost ${className}`}
            aria-label={copied ? 'Email copied to clipboard' : `Copy email ${site.email}`}
        >
            <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden="true">
                {copied ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                    </svg>
                ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="11" height="11" rx="2.5" />
                        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                    </svg>
                )}
            </span>
            {copied ? 'Copied!' : site.email}
        </button>
    );
}
