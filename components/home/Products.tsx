import Image from 'next/image';
import { useRef, useState } from 'react';
import projects from '../../data/portfolio.json';
import { ArrowUpRight } from '../ui/Icon';
import styles from './WorkIndex.module.css';

const filters = ['All work', 'AI engineering', 'Growth & CRO', 'Full-stack'] as const;
type Filter = (typeof filters)[number];
type Project = (typeof projects)[number];

const screens: Record<string, string> = {
    sidely: 'Sidely’s Google Ads agent and its approval flow',
    'meet-eric': 'Meet Eric demo showing an A/B test proposal and mobile preview',
    rentumo: 'Rentumo’s UK rental search and search agent',
    parrot: 'Parrot AI’s image and video tools',
    medexpress: 'Treatment navigation on MedExpress',
    eevy: 'Eevy AI’s Shopify experiment preview',
    ziphealth: 'The ZipHealth treatment selection page',
    osmosis: 'The Osmosis medical library and topic browser',
    levity: 'The Levity onboarding page',
    urbx: 'The Urbx logistics website',
    audiancer: 'An Audiancer report grouping audience sentiment by topic',
};

function ProjectLink({ project }: { project: Project }) {
    const url =
        project.slug === 'sidely'
            ? 'https://getsidely.com'
            : project.slug === 'audiancer'
              ? 'https://www.audiancer.com'
              : null;
    if (!url) return null;
    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="ulink">
            Visit {project.name} <ArrowUpRight size={15} />
        </a>
    );
}

export default function Products() {
    const [filter, setFilter] = useState<Filter>('All work');
    const [current, setCurrent] = useState<number | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const visible = projects.filter((p) => filter === 'All work' || p.focus.includes(filter));
    const selected = current === null ? null : visible[current];

    function show(index: number) {
        setCurrent(index);
        const el = dialog.current;
        if (!el) return;
        if (!el.open) el.showModal();
        el.scrollTop = 0;
    }

    return (
        <section id="products" className="py-16 md:py-24">
            <div className="shell">
                <div className={styles.head}>
                    <h2 className="font-display text-display-md">
                        Selected <i className="accent-italic">work</i>
                    </h2>
                    <div className={styles.filters} role="group" aria-label="Filter projects">
                        {filters.map((option) => (
                            <button
                                key={option}
                                type="button"
                                aria-pressed={filter === option}
                                onClick={() => setFilter(option)}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
                <p aria-live="polite" className="sr-only">
                    {visible.length} projects
                </p>
                <div className={styles.grid} key={filter}>
                    {visible.map((project, i) => {
                        const featured = project.slug === 'sidely' && filter === 'All work';
                        const label = project.title.split(' | ')[1] ?? project.role;
                        return (
                            <article
                                id={project.slug}
                                key={project.slug}
                                className={featured ? styles.lead : undefined}
                            >
                                <button
                                    type="button"
                                    className={styles.art}
                                    onClick={() => show(i)}
                                    aria-haspopup="dialog"
                                    aria-label={`View ${project.name} project`}
                                >
                                    <Image
                                        src={`/media/showcase/${project.slug}.webp`}
                                        width={1600}
                                        height={1200}
                                        sizes={
                                            featured
                                                ? '(max-width: 767px) 92vw, 680px'
                                                : '(max-width: 699px) 92vw, (max-width: 1050px) 46vw, 560px'
                                        }
                                        alt={screens[project.slug] ?? project.name}
                                    />
                                </button>
                                <div className={styles.caption}>
                                    {featured && <p className={styles.role}>{project.role}</p>}
                                    <h3>
                                        <button type="button" aria-haspopup="dialog" onClick={() => show(i)}>
                                            {project.name} <ArrowUpRight size={featured ? 27 : 19} />
                                        </button>
                                    </h3>
                                    <p className={styles.summary}>{label}</p>
                                    {featured && (
                                        <>
                                            <p className={styles.excerpt}>
                                                I built Sidely to spot wasted ad spend between account reviews. It
                                                sends a proposed fix to Slack or Telegram, waits for approval by
                                                default and checks that the change worked.
                                            </p>
                                            <ProjectLink project={project} />
                                        </>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
            <dialog
                className={styles.viewer}
                ref={dialog}
                aria-labelledby="project-title"
                onClose={() => setCurrent(null)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
            >
                <div className={styles.toolbar}>
                    <button type="button" onClick={() => dialog.current?.close()}>
                        Close <span aria-hidden="true">×</span>
                    </button>
                    <div className="flex items-center gap-5">
                        <button
                            type="button"
                            onClick={() => show(((current ?? 0) + visible.length - 1) % visible.length)}
                        >
                            ← Previous
                        </button>
                        <button type="button" onClick={() => show(((current ?? 0) + 1) % visible.length)}>
                            Next →
                        </button>
                    </div>
                </div>
                {selected && (
                    <div className={styles.details}>
                        <div className={styles.info}>
                            <div>
                                <h3 aria-live="polite" id="project-title">
                                    {selected.name}
                                </h3>
                                <p className={styles.role}>{selected.role}</p>
                            </div>
                            <div>
                                <p>{selected.description}</p>
                                <p className={styles.skills}>{selected.skills.join(' · ')}</p>
                                <ProjectLink project={selected} />
                            </div>
                        </div>
                        <a
                            href={`/media/showcase/${selected.slug}-screen.webp`}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={selected.slug}
                            className={styles.screen}
                        >
                            <Image
                                unoptimized
                                src={`/media/showcase/${selected.slug}-screen.webp`}
                                alt={screens[selected.slug] ?? selected.name}
                                width={1600}
                                height={1000}
                            />
                            <span>
                                Open full-size screenshot <ArrowUpRight size={16} />
                            </span>
                        </a>
                    </div>
                )}
            </dialog>
        </section>
    );
}
