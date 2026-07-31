import type { ReactNode } from 'react';

interface MarqueeProps {
    children: ReactNode;
    /** seconds for one full loop */
    duration?: number;
    reverse?: boolean;
    pauseOnHover?: boolean;
    className?: string;
    gap?: string;
    fade?: boolean;
    /**
     * How many copies of `children` sit on the track. Two is the minimum for a
     * seamless loop, but two only *looks* seamless when one copy is already wider
     * than the viewport — otherwise a blank stretch scrolls past between copies.
     * Bump this when the content is short relative to the container.
     */
    repeat?: number;
}

/**
 * Seamless horizontal marquee. `repeat` identical groups sit side by side with NO
 * gap between them; each group carries the item gap internally AND as trailing
 * padding, so translateX(-100/repeat%) === exactly one group width — no whitespace
 * at the loop seam, and enough copies to keep the strip full at any viewport width.
 * Honors prefers-reduced-motion (globals.css freezes the animation).
 */
export default function Marquee({
    children,
    duration = 40,
    reverse = false,
    pauseOnHover = true,
    className = '',
    gap = '3.5rem',
    fade = true,
    repeat = 2,
}: MarqueeProps) {
    const groups = Math.max(2, repeat);
    const groupStyle = { gap, paddingRight: gap } as const;
    return (
        <div
            className={`group relative overflow-hidden ${className}`}
            style={
                fade
                    ? {
                          maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
                          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
                      }
                    : undefined
            }
        >
            <div
                className={`flex w-max animate-marquee ${pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''}`}
                style={{
                    ['--marquee-duration' as string]: `${duration}s`,
                    ['--marquee-shift' as string]: `-${100 / groups}%`,
                    animationDirection: reverse ? 'reverse' : 'normal',
                }}
            >
                {Array.from({ length: groups }).map((_, i) => (
                    <div
                        key={i}
                        className="flex shrink-0 items-center"
                        style={groupStyle}
                        aria-hidden={i > 0 ? 'true' : undefined}
                    >
                        {children}
                    </div>
                ))}
            </div>
        </div>
    );
}
