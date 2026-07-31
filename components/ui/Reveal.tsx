import { createElement, useEffect, useRef, useState, type ReactNode } from 'react';

type Tag = 'div' | 'section' | 'li' | 'article' | 'span' | 'header' | 'footer';

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    as?: Tag;
}

export default function Reveal({ children, className = '', delay = 0, as = 'div' }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        io.disconnect();
                    }
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return createElement(
        as as 'div',
        {
            ref,
            className: `reveal ${visible ? 'is-visible' : ''} ${className}`.trim(),
            style: delay ? { transitionDelay: `${delay}ms` } : undefined,
        },
        children,
    );
}
