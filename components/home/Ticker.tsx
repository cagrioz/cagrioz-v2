import Image from 'next/image';

const collaborators = [
    { name: 'Meet Eric', path: 'logos/meet-eric.png', width: 39, height: 20, mark: true },
    { name: 'Rentumo', path: 'logos/rentumo.svg', width: 112, height: 28 },
    { name: 'HeliosX', path: 'heliosx/heliosx.svg', width: 86, height: 31 },
    { name: 'Parrot AI', path: 'logos/parrot.png', width: 26, height: 26, mark: true },
    { name: 'Eevy AI', path: 'eevy/logo.png', width: 96, height: 27 },
    { name: 'Osmosis', path: 'logos/osmosis-mark.png', width: 28, height: 28, mark: true },
];

export default function Ticker() {
    return (
        <section className="border-y border-line bg-white" aria-label="Teams I’ve worked with">
            <div className="shell py-7 flex flex-col lg:flex-row items-center gap-6 lg:gap-12">
                <p className="shrink-0 text-sm text-ink-muted">Teams I’ve worked with</p>
                <ul className="grid grid-cols-2 min-[430px]:grid-cols-3 md:grid-cols-6 gap-y-6 gap-x-3 w-full lg:flex lg:justify-between">
                    {collaborators.map(({ name, path, width, height, mark }) => (
                        <li
                            key={name}
                            className="flex items-center justify-center gap-1.5 h-8 text-ink font-semibold text-[1.05rem] tracking-[-.045em] whitespace-nowrap"
                        >
                            <Image
                                src={`/media/${path}`}
                                alt={mark ? '' : name}
                                width={width}
                                height={height}
                                unoptimized
                                className={name === 'Parrot AI' ? 'rounded-md' : ''}
                            />
                            {mark && name}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
