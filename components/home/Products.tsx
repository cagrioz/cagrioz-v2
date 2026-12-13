import Image, { getImageProps } from 'next/image';
import { useRef, useState } from 'react';
import projects from '../../data/portfolio.json';
import { ArrowUpRight } from '../ui/Icon';
import styles from './WorkIndex.module.css';

const filters = ['All work', 'AI engineering', 'Growth & CRO', 'Full-stack'] as const;
type Filter = (typeof filters)[number];
type Project = (typeof projects)[number];

function CaseCover({ project, featured }: { project: Project; featured: boolean }) {
    const { slug, coverAlt } = project;
    // The lead gets its own wide composition. Phones use the full portrait-friendly cover.
    const wide = featured
        ? getImageProps({
              src: `/media/cases/${slug}-feature.webp`,
              width: 2400,
              quality: 88,
              height: 1200,
              sizes: '(max-width: 1248px) 92vw, 1152px',
              alt: coverAlt,
          }).props
        : null;
    return (
        <picture className={styles.art}>
            {wide && (
                <source
                    media="(min-width: 768px)"
                    srcSet={wide.srcSet}
                    sizes={wide.sizes}
                    width="2400"
                    height="1200"
                />
            )}
            <Image
                src={`/media/cases/${slug}.webp`}
                width={1600}
                quality={87}
                height={1200}
                sizes={featured ? '92vw' : '(max-width: 699px) 92vw, (max-width: 1248px) 46vw, 560px'}
                alt={coverAlt}
            />
        </picture>
    );
}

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
    const screen =
        selected && `/media/${selected.slug === 'audiancer' ? 'cases' : 'showcase'}/${selected.slug}-screen.webp`;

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
                                aria-label={option}
                                aria-pressed={filter === option}
                                onClick={() => setFilter(option)}
                            >
                                {option === 'AI engineering' ? (
                                    <>
                                        AI<span className="max-[353px]:hidden"> engineering</span>
                                    </>
                                ) : (
                                    option
                                )}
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
                        return (
                            <article
                                id={project.slug}
                                key={project.slug}
                                className={featured ? styles.lead : undefined}
                            >
                                <CaseCover project={project} featured={featured} />
                                <div className={styles.caption}>
                                    <h3>
                                        <button
                                            type="button"
                                            aria-haspopup="dialog"
                                            aria-label={`View ${project.name} project`}
                                            onClick={() => show(i)}
                                        >
                                            {project.name} <ArrowUpRight size={20} />
                                        </button>
                                    </h3>
                                    <p className={styles.summary}>{project.summary}</p>
                                    {featured && <ProjectLink project={project} />}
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
                onKeyDown={(event) => {
                    if (current === null) return;
                    if (event.key === 'ArrowRight') show((current + 1) % visible.length);
                    if (event.key === 'ArrowLeft') show((current + visible.length - 1) % visible.length);
                }}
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
                {selected && screen && (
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
                            href={screen}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={selected.slug}
                            className={styles.screen}
                        >
                            <Image
                                unoptimized
                                src={screen}
                                alt={
                                    selected.slug === 'sidely'
                                        ? 'Sidely landing page showing its Google Ads approval flow'
                                        : selected.coverAlt
                                }
                                width={selected.slug === 'audiancer' ? 1440 : 1600}
                                height={selected.slug === 'audiancer' ? 569 : 1000}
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
