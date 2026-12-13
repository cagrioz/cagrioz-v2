const CLAUDE = '#D97757';

/**
 * Claude's sunburst. The whole mark turns slowly while a pulse of light chases
 * around the rays — one calm, continuous motion instead of a stack of effects.
 */
function Burst() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="relative h-full w-full animate-[spin_26s_linear_infinite]"
            aria-hidden="true"
        >
            {Array.from({ length: 12 }).map((_, i) => {
                const long = i % 2 === 0;
                return (
                    <g key={i} transform={`rotate(${i * 30} 12 12)`}>
                        <rect
                            x="11.15"
                            y={long ? 2.1 : 4.2}
                            width="1.7"
                            height={long ? 8.2 : 6.1}
                            rx=".85"
                            fill={CLAUDE}
                            className="animate-ray"
                            style={{
                                transformBox: 'view-box',
                                transformOrigin: '12px 12px',
                                // Negative, so the chase is already under way on the first frame.
                                animationDelay: `${(i * 0.18 - 2.2).toFixed(2)}s`,
                            }}
                        />
                    </g>
                );
            })}
        </svg>
    );
}

/** The burst on its soft bloom. Fills whatever box it is given. */
export function ClaudeSun() {
    return (
        <span className="relative flex h-full w-full items-center justify-center">
            <span
                className="absolute inset-0 rounded-full blur-[10px] animate-glowPulse"
                style={{ background: CLAUDE }}
                aria-hidden="true"
            />
            <Burst />
        </span>
    );
}
