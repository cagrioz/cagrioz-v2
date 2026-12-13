import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import projects from '../../data/portfolio.json';
import { ArrowUpRight } from '../ui/Icon';
import styles from './WorkIndex.module.css';

const filters = ['All work', 'AI engineering', 'Growth & CRO', 'Full-stack'] as const;
type Filter = (typeof filters)[number];
type Project = (typeof projects)[number];

function ProjectGallery({ items, onOpen }: { items: Project[]; onOpen: (index: number) => void }) {
    const track = useRef<HTMLDivElement>(null);
    const target = useRef<number | null>(null);
    const returnToHeading = useRef(false);
    const [expanded, setExpanded] = useState(false);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    useEffect(() => {
        const el = track.current;
        if (!el || expanded) return;
        if (returnToHeading.current) {
            returnToHeading.current = false;
            el.closest('section')?.scrollIntoView();
        }
        function resetTarget() {
            target.current = null;
        }
        function update() {
            if (!el) return;
            if (target.current !== null && Math.abs(el.scrollLeft - target.current) < 1) resetTarget();
            setAtStart(el.scrollLeft < 2);
            setAtEnd(el.scrollWidth - el.clientWidth - el.scrollLeft < 2);
        }
        const observer = new ResizeObserver(() => {
            resetTarget();
            update();
        });
        observer.observe(el);
        el.addEventListener('scroll', update, { passive: true });
        el.addEventListener('scrollend', resetTarget);
        el.addEventListener('pointerdown', resetTarget);
        el.addEventListener('wheel', resetTarget, { passive: true });
        update();
        return () => {
            observer.disconnect();
            el.removeEventListener('scroll', update);
            el.removeEventListener('scrollend', resetTarget);
            el.removeEventListener('pointerdown', resetTarget);
            el.removeEventListener('wheel', resetTarget);
            resetTarget();
        };
    }, [expanded]);

    function move(direction: number) {
        const el = track.current;
        if (!el || (direction === -1 ? atStart : atEnd)) return;
        const first = el.children[0];
        const second = el.children[1];
        if (!first || !second) return;
        const stride = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
        const count = Math.max(1, Math.round(el.clientWidth / stride));
        const next = (target.current ?? el.scrollLeft) + direction * count * stride;
        target.current = Math.max(0, Math.min(next, el.scrollWidth - el.clientWidth));
        el.scrollTo({ left: target.current });
    }

    return (
        <>
            <div id="project-list" ref={track} className={`${styles.grid} ${expanded ? styles.expanded : ''}`}>
                {items.map((project, i) => (
                    <article key={project.slug} id={project.slug}>
                        <h3>
                            <button
                                type="button"
                                aria-haspopup="dialog"
                                aria-label={`View ${project.name} project`}
                                onClick={() => onOpen(i)}
                            >
                                <span className={styles.art}>
                                    <Image
                                        src={`/media/cases/${project.slug}.webp`}
                                        alt={project.coverAlt}
                                        width={1600}
                                        height={1200}
                                        quality={88}
                                        sizes="(max-width: 639px) 90vw, (max-width: 939px) 44vw, (max-width: 1248px) 30vw, 370px"
                                    />
                                </span>
                                <span className={styles.caption}>
                                    {project.name}
                                    <ArrowUpRight size={17} />
                                </span>
                            </button>
                        </h3>
                    </article>
                ))}
            </div>
            <div className={styles.controls}>
                <button
                    type="button"
                    aria-controls="project-list"
                    aria-expanded={expanded}
                    className="ulink text-sm"
                    onClick={() => {
                        returnToHeading.current = expanded;
                        setExpanded(!expanded);
                    }}
                >
                    {expanded ? 'Show fewer projects' : `View all ${items.length} projects`}
                    <span aria-hidden="true">{expanded ? '−' : '+'}</span>
                </button>
                {!expanded && (
                    <div className={styles.pager}>
                        <button
                            type="button"
                            aria-label="Previous projects"
                            aria-controls="project-list"
                            aria-disabled={atStart}
                            onClick={() => move(-1)}
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            aria-label="Next projects"
                            aria-controls="project-list"
                            aria-disabled={atEnd}
                            onClick={() => move(1)}
                        >
                            →
                        </button>
                    </div>
                )}
            </div>
        </>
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
        <section id="products" className="-scroll-mt-8 py-10 md:-scroll-mt-6 md:py-14">
            <div className="shell">
                <div className={styles.head}>
                    <h2 className="font-display text-display-md">
                        Selected <i className="accent-italic text-gradient">work</i>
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
                <ProjectGallery key={filter} items={visible} onOpen={show} />
            </div>
            <dialog
                className={styles.viewer}
                ref={dialog}
                aria-labelledby="project-title"
                onClose={() => setCurrent(null)}
                onKeyDown={(event) => {
                    if (current === null || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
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
