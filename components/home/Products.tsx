import Image from 'next/image';
import { useState } from 'react';
import projects from '../../data/portfolio.json';
import { ArrowUpRight } from '../ui/Icon';
import SectionHeader from '../ui/SectionHeader';

const filters = ['All work', 'AI engineering', 'Growth & CRO', 'Full-stack'] as const;
type Filter = (typeof filters)[number];
type Project = (typeof projects)[number];

function CaseStudy({ project, featured }: { project: Project; featured: boolean }) {
    const { slug, name, title, role, skills, description } = project;
    const link = slug === 'sidely' ? 'https://getsidely.com' : slug === 'audiancer' ? 'https://www.audiancer.com' : null;

    return (
        <article id={slug} className={`card overflow-hidden scroll-mt-24 ${featured ? 'lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center' : ''}`}>
            <Image
                src={`/media/work/${slug}.webp`}
                width={1600}
                height={1200}
                sizes="(max-width: 1023px) 94vw, (max-width: 1280px) 45vw, 575px"
                alt={title.replace(' | ', ' — ')}
                className="w-full h-auto"
            />
            <div className="p-6 md:p-8">
                <p className="eyebrow !leading-relaxed">{role}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-ink">{slug === 'osmosis' ? 'Osmosis by Elsevier' : name}</h3>
                <p className="mt-4 text-ink-body leading-relaxed">{description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
                    {skills.map(skill => <li key={skill} className="chip">{skill}</li>)}
                </ul>
                {link && (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="ulink mt-6">
                        Visit {name} <ArrowUpRight size={15} />
                    </a>
                )}
            </div>
        </article>
    );
}

export default function Products() {
    const [filter, setFilter] = useState<Filter>('All work');
    const visible = projects.filter(project => filter === 'All work' || project.focus.includes(filter));

    return (
        <section id="products" className="py-16 md:py-24 scroll-mt-16">
            <div className="shell">
                <SectionHeader label="Selected work" title="AI products and growth experiments"
                    lead="I built Sidely and Audiancer. The other projects show what I’ve shipped with client teams, from analytics agents to checkout experiments." />
                <div className="my-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
                    {filters.map(option => (
                        <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}
                            className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${filter === option ? 'bg-ink text-white' : 'border border-line bg-paper-raised text-ink hover:border-ink'}`}>
                            {option}
                        </button>
                    ))}
                </div>
                <span aria-live="polite" className="sr-only">{visible.length} projects</span>
                <div className="grid lg:grid-cols-2 gap-6">
                    {visible.map((project, index) => (
                        <CaseStudy key={project.slug} project={project} featured={index === 0 && visible.length % 2 === 1} />
                    ))}
                </div>
            </div>
        </section>
    );
}
