import Image from 'next/image';
import Marquee from '../ui/Marquee';

type Item = {
    name: string;
    src: string;
    /** intrinsic pixels, for next/image */
    w: number;
    h: number;
    /** rendered height in px — tuned per logo so optical weight matches */
    box?: number;
    /** rendered width cap in px, so wide wordmarks don't dominate the row */
    maxW?: number;
    /** square mark that needs its name spelled out next to it */
    mark?: boolean;
    /** logo is a coloured tile, not alpha-cut artwork — keep it in colour */
    tile?: boolean;
};

/**
 * Logo wall. Every logo is flattened to a single ink silhouette via `brightness(0)`
 * — this normalises brand colours AND rescues the near-white marks (Urbx, Vesl)
 * that were invisible on a light background. Heights and width caps are tuned per
 * logo so a 7:1 wordmark (OSF) and a 2.4:1 one (Levity) read at the same weight.
 */
const items: Item[] = [
    { name: 'Meet Eric', src: '/media/logos/meet-eric.png', w: 240, h: 122, box: 20, mark: true },
    { name: 'Rentumo', src: '/media/logos/rentumo.svg', w: 200, h: 50, box: 20 },
    { name: 'HeliosX', src: '/media/heliosx/heliosx.svg', w: 130, h: 47, box: 20 },
    { name: 'Eevy AI', src: '/media/eevy/logo.png', w: 210, h: 59, box: 19 },
    { name: 'Parrot AI', src: '/media/logos/parrot.png', w: 40, h: 40, box: 21, mark: true, tile: true },
    { name: 'MedExpress', src: '/media/heliosx/medexpress.png', w: 1110, h: 254, box: 17, maxW: 84 },
    { name: 'ZipHealth', src: '/media/heliosx/ziphealth.png', w: 288, h: 76, box: 18, maxW: 84 },
    { name: 'Levity', src: '/media/logos/levity.svg', w: 96, h: 40, box: 20 },
    { name: 'RocketRx', src: '/media/logos/rocketrx.png', w: 364, h: 64, box: 16, maxW: 84 },
    { name: 'Osmosis', src: '/media/logos/osmosis-mark.png', w: 32, h: 32, box: 21, mark: true },
    { name: 'OSF Digital', src: '/media/clients/osf.png', w: 820, h: 115, box: 14, maxW: 84 },
    { name: 'Upwork', src: '/media/clients/upwork.png', w: 320, h: 86, box: 18, maxW: 84 },
    { name: 'Urbx', src: '/media/logos/urbx.svg', w: 123, h: 30, box: 17, maxW: 84 },
    { name: 'Vesl', src: '/media/logos/vesl.png', w: 284, h: 56, box: 16, maxW: 84 },
];

export default function Ticker() {
    return (
        <section className="border-y border-line bg-paper-raised/50" aria-label="Selected teams and products">
            <div className="shell py-6 md:py-7 flex flex-col md:flex-row md:items-center gap-5 md:gap-9">
                <p className="eyebrow shrink-0 md:max-w-[8.5rem]">Shipped with &amp; for</p>
                {/* repeat=4 keeps the strip full on ultrawide viewports — no blank stretch at the seam */}
                <Marquee duration={30} gap="3.25rem" repeat={4} className="flex-1">
                    {items.map((it) => (
                        <div
                            key={it.name}
                            className="flex h-7 shrink-0 items-center gap-2 opacity-50 transition-opacity duration-500 group-hover:opacity-75"
                            title={it.name}
                        >
                            <Image
                                src={it.src}
                                alt={it.mark ? '' : it.name}
                                width={it.w}
                                height={it.h}
                                unoptimized
                                className={it.tile ? 'rounded-[5px]' : ''}
                                style={{
                                    height: it.box ?? 18,
                                    width: 'auto',
                                    maxWidth: it.maxW,
                                    objectFit: 'contain',
                                    filter: it.tile ? 'saturate(0.85)' : 'brightness(0)',
                                }}
                            />
                            {it.mark && (
                                <span className="font-display text-[0.95rem] font-medium tracking-tight text-ink whitespace-nowrap">
                                    {it.name}
                                </span>
                            )}
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    );
}
