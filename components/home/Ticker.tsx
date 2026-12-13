import Image from 'next/image';

const collaborators = [
    { name: 'Meet Eric', path: 'logos/meet-eric.png', width: 34, height: 17, mark: true },
    { name: 'Rentumo', path: 'logos/rentumo.svg', width: 96, height: 24 },
    { name: 'HeliosX', path: 'heliosx/heliosx.svg', width: 75, height: 27 },
    { name: 'Parrot AI', path: 'logos/parrot.png', width: 22, height: 22, mark: true },
    { name: 'Eevy AI', path: 'eevy/logo.png', width: 82, height: 23 },
    { name: 'Osmosis', path: 'logos/osmosis-mark.png', width: 24, height: 24, mark: true },
];

export default function Ticker() {
    return (
        <section className="border-y border-line bg-white" aria-label="Teams I’ve worked with">
            <div className="shell py-4 md:py-5 flex flex-col lg:flex-row items-center gap-3 lg:gap-10">
                <p className="shrink-0 text-[.82rem] text-ink-muted">Teams I’ve worked with</p>
                <ul className="grid grid-cols-2 min-[430px]:grid-cols-3 md:grid-cols-6 gap-y-2 gap-x-3 w-full lg:flex lg:justify-between grayscale opacity-60">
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
            </div>
        </section>
    );
}
