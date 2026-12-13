import Image from 'next/image';
import { useState } from 'react';
import projects from '../../data/portfolio.json';
import { ArrowUpRight } from '../ui/Icon';
import styles from './WorkIndex.module.css';

const filters = ['All work', 'AI engineering', 'Growth & CRO', 'Full-stack'] as const;
type Filter = (typeof filters)[number];
type Project = (typeof projects)[number];
const highlights = ['sidely', 'meet-eric', 'eevy'];

function Cover({ project, small = false }: { project: Project; small?: boolean }) {
    return (
        <Image
            src={`/media/work/${project.slug}.webp`}
            width={1600}
            height={1200}
            sizes={small ? '120px' : '(max-width: 767px) 94vw, (max-width: 1280px) 45vw, 575px'}
            alt={small ? '' : project.title.replace(' | ', ' — ')}
            className="w-full h-auto"
        />
    );
}

function CaseText({ project }: { project: Project }) {
    const { slug, name, description, role, skills } = project;
    const link =
        slug === 'sidely' ? 'https://getsidely.com' : slug === 'audiancer' ? 'https://www.audiancer.com' : null;
    return (
        <div>
            <p className={styles.role}>{role}</p>
            <p className="mt-3 text-ink-body leading-relaxed">{description}</p>
            <p className={styles.stack}>{skills.join('  ·  ')}</p>
            {link && (
                <a href={link} target="_blank" rel="noopener noreferrer" className="ulink mt-5">
                    Visit {name} <ArrowUpRight size={15} />
                </a>
            )}
        </div>
    );
}

function Feature({ project, lead }: { project: Project; lead: boolean }) {
    return (
        <article id={project.slug} className={`${styles.feature} ${lead ? styles.lead : ''}`}>
            <div className={styles.art}>
                <Cover project={project} />
            </div>
            <div className={styles.featureCopy}>
                <h3>{project.name}</h3>
                <CaseText project={project} />
            </div>
        </article>
    );
}

function ProjectRow({ project }: { project: Project }) {
    const [name, scope] = project.title.split(' | ');
    return (
        <details className={styles.row} id={project.slug}>
            <summary>
                <span className={styles.thumb}>
                    <Cover project={project} small />
                </span>
                <strong>{name}</strong>
                <span className={styles.scope}>{scope}</span>
                <span className={styles.expand} aria-hidden="true" />
            </summary>
            <div className={styles.expanded}>
                <div className={styles.art}>
                    <Cover project={project} />
                </div>
                <CaseText project={project} />
            </div>
        </details>
    );
}

export default function Products() {
    const [filter, setFilter] = useState<Filter>('All work');
    const visible = projects.filter((project) => filter === 'All work' || project.focus.includes(filter));
    const featured =
        filter === 'All work'
            ? visible.filter((project) => highlights.includes(project.slug))
            : visible.slice(0, 1);
    const rest = visible.filter((project) => !featured.includes(project));

    return (
        <section id="products" className="py-16 md:py-24 scroll-mt-6">
            <div className="shell">
                <div className={styles.head}>
                    <div>
                        <p className="eyebrow">Portfolio · {String(projects.length).padStart(2, '0')} projects</p>
                        <h2 className="mt-3 font-display text-display-md">
                            Selected <i className="accent-italic text-gradient">work</i>
                        </h2>
                    </div>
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
                <span aria-live="polite" className="sr-only">
                    {visible.length} projects
                </span>
                <div key={filter} className={styles.collection}>
                    <div className={styles.features}>
                        {featured.map((project, i) => (
                            <Feature key={project.slug} project={project} lead={i === 0} />
                        ))}
                    </div>
                    <div className={styles.index}>
                        {rest.map((project) => (
                            <ProjectRow key={project.slug} project={project} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
