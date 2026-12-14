import Image from 'next/image';
import Marquee from '../ui/Marquee';

const collaborators = [
    { name: 'Meet Eric', path: 'logos/meet-eric.png', width: 34, height: 17, mark: true },
    { name: 'Rentumo', path: 'logos/rentumo.svg', width: 96, height: 24 },
    { name: 'MedExpress', path: 'heliosx/medexpress.png', width: 100, height: 23 },
    { name: 'Elsevier', path: 'logos/elsevier.svg', width: 101, height: 16 },
    { name: 'HeliosX', path: 'heliosx/heliosx.svg', width: 75, height: 27 },
    { name: 'Parrot AI', path: 'logos/parrot.png', width: 22, height: 22, mark: true },
    { name: 'Levity', path: 'logos/levity.svg', width: 65, height: 27 },
    { name: 'Osmosis', path: 'logos/osmosis-mark.png', width: 24, height: 24, mark: true },
    { name: 'OSF Digital', path: 'clients/osf.png', width: 118, height: 17 },
    { name: 'ZipHealth', path: 'heliosx/ziphealth.png', width: 86, height: 23 },
    { name: 'Eevy AI', path: 'eevy/logo.png', width: 82, height: 23 },
];

export default function Ticker() {
    return (
        <section className="border-y border-line bg-white" aria-label="Teams I’ve worked with">
            <div className="shell py-4 md:py-5 flex flex-col lg:flex-row items-center gap-3 lg:gap-10">
                <p className="shrink-0 text-[.82rem] text-ink-muted">Teams I’ve worked with</p>
                <Marquee
                    className="w-full min-w-0 grayscale opacity-60"
                    duration={42}
                    pauseOnHover={false}
                    gap="0px"
                >
                    <ul className="flex items-center gap-10 px-5 md:gap-14 md:px-7">
                        {collaborators.map(({ name, path, width, height, mark }) => (
                            <li
                                key={name}
                                className="flex items-center justify-center gap-1.5 h-7 text-ink font-semibold text-[.95rem] tracking-[-.045em] whitespace-nowrap"
                            >
                                <Image
                                    src={`/media/${path}`}
                                    alt={mark ? '' : name}
                                    width={width}
                                    height={height}
                                    loading="eager"
                                    unoptimized
                                    className={
                                        name === 'Parrot AI'
                                            ? 'rounded-md'
                                            : name === 'Rentumo'
                                              ? 'contrast-150'
                                              : 'brightness-0'
                                    }
                                />
                                {mark && name}
                            </li>
                        ))}
                    </ul>
                </Marquee>
            </div>
        </section>
    );
}
