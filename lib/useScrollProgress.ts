import { useEffect, useState, type RefObject } from 'react';

interface Options {
    /** viewport line the element is measured against — 0 = top, 1 = bottom */
    line?: number;
    /** value returned when the visitor asked for reduced motion */
    reduced?: number;
}

/**
 * Progress (0 → 1) of an element travelling past a line in the viewport:
 * 0 while its top is still below the line, 1 once its bottom has passed it.
 * Drives the timeline rail fill and the About collage parallax.
 */
export default function useScrollProgress<T extends HTMLElement>(
    ref: RefObject<T>,
    { line = 0.65, reduced = 1 }: Options = {},
) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setProgress(reduced);
            return;
        }

        let frame = 0;
        const measure = () => {
            frame = 0;
            const rect = el.getBoundingClientRect();
            const p = (window.innerHeight * line - rect.top) / (rect.height || 1);
            setProgress(p < 0 ? 0 : p > 1 ? 1 : p);
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(measure);
        };

        measure();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [ref, line, reduced]);

    return progress;
}
