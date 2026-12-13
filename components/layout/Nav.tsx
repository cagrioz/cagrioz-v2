import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site, nav } from '../../data/site';

export default function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                scrolled || open
                    ? 'bg-paper/85 backdrop-blur-md border-b border-line'
                    : 'border-b border-transparent'
            }`}
        >
            <div className="shell flex items-center justify-between h-16 md:h-[4.5rem]">
                <div className="flex items-center gap-5">
                    <Link
                        href="/"
                        className="group inline-flex items-end gap-[0.1em] font-display text-xl md:text-2xl font-semibold leading-none tracking-tight text-ink"
                        aria-label={`${site.name} — home`}
                    >
                        <span className="leading-none">Cagri</span>
                        {/* the dot is the whole mark — gradient fill, blooms on hover */}
                        <span
                            className="mb-[0.05em] h-[0.28em] w-[0.28em] rounded-full bg-brand-grad transition-transform duration-500 ease-editorial group-hover:scale-[1.5]"
                            aria-hidden="true"
                        />
                    </Link>
                    <span className="hidden lg:inline-flex items-center gap-2 text-xs text-ink-body">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                        {site.availability}
                    </span>
                </div>

                <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
                    {nav.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="text-sm text-ink-body/80 hover:text-ink transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                    <a href="#contact" className="btn btn-primary !py-2.5 !px-5 text-sm">
                        Let’s talk
                    </a>
                </nav>

                <button
                    type="button"
                    className="md:hidden inline-flex items-center justify-center h-10 w-10 -mr-2 text-ink"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    onClick={() => setOpen((v) => !v)}
                >
                    <span className="relative block w-5 h-4">
                        <span
                            className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-300 ${
                                open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                            }`}
                        />
                        <span
                            className={`absolute left-0 top-1/2 -translate-y-1/2 h-[1.5px] w-5 bg-current transition-opacity duration-200 ${
                                open ? 'opacity-0' : 'opacity-100'
                            }`}
                        />
                        <span
                            className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-300 ${
                                open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
                            }`}
                        />
                    </span>
                </button>
            </div>

            {/* Mobile menu */}
            <div
                id="mobile-menu"
                className={`md:hidden overflow-hidden transition-[max-height] duration-500 ease-editorial ${
                    open ? 'max-h-96' : 'max-h-0'
                }`}
            >
                <nav className="shell flex flex-col gap-1 pb-6 pt-2" aria-label="Mobile">
                    {nav.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="py-3 text-lg text-ink border-b border-line"
                        >
                            {item.label}
                        </a>
                    ))}
                    <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-4 w-full">
                        Let’s talk
                    </a>
                </nav>
            </div>
        </header>
    );
}
