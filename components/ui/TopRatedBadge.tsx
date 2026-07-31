import { site } from '../../data/site';

const UPWORK_GREEN = '#14A800';

/** Award rosette — scalloped disc with a check, in Upwork green. */
function Rosette() {
    return (
        <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
            <g fill={UPWORK_GREEN}>
                {Array.from({ length: 12 }).map((_, i) => (
                    <rect
                        key={i}
                        x="18.6"
                        y="2.4"
                        width="2.8"
                        height="7"
                        rx="1.4"
                        transform={`rotate(${i * 30} 20 20)`}
                    />
                ))}
            </g>
            <circle cx="20" cy="20" r="14" fill={UPWORK_GREEN} />
            <path
                d="m14.8 20.2 3.7 3.7 6.7-7.1"
                fill="none"
                stroke="#fff"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default function TopRatedBadge({ className = '' }: { className?: string }) {
    return (
        <a
            href={site.upwork.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-3 ${className}`}
            aria-label={`${site.upwork.badge} on Upwork — ${site.upwork.jss}, ${site.upwork.rating} rating`}
        >
            <span className="h-8 w-8 shrink-0 transition-transform duration-500 ease-editorial group-hover:scale-110">
                <Rosette />
            </span>

            <span className="flex flex-col gap-[7px]">
                <span className="whitespace-nowrap text-[0.85rem] font-medium leading-none text-ink">
                    {site.upwork.badge}
                    <span className="ml-1.5 font-normal text-ink-muted transition-colors group-hover:text-ink-body">
                        on Upwork
                    </span>
                </span>
                <span className="flex items-center gap-2">
                    <span className="block h-[3px] w-14 overflow-hidden rounded-full bg-line-strong/40" aria-hidden="true">
                        <span
                            className="block h-full w-full origin-left rounded-full animate-meter"
                            style={{ background: UPWORK_GREEN }}
                        />
                    </span>
                    <span className="font-mono text-[0.68rem] leading-none text-ink-muted">{site.upwork.jss}</span>
                </span>
            </span>
        </a>
    );
}
