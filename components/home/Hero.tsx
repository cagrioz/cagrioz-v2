import Image from 'next/image';
import { useState } from 'react';
import { reviews } from '../../data/reviews';
import { site } from '../../data/site';
import { ArrowRight, ArrowUpRight } from '../ui/Icon';
import TopRatedBadge from '../ui/TopRatedBadge';
import Workflow from './Workflow';
import styles from './Studio.module.css';

const highlights = reviews.filter((review) => review.short);

function ReviewPreview() {
    const [index, setIndex] = useState(0);
    const review = highlights[index];
    if (!review) return null;

    function move(delta: number) {
        setIndex((current) => (current + delta + highlights.length) % highlights.length);
    }

    return (
        <div role="group" aria-label="Client reviews" className={styles.preview}>
            <button type="button" aria-label="Previous review" onClick={() => move(-1)}>
                <ArrowRight className="rotate-180" />
            </button>
            <a href="#reviews" aria-live="polite" aria-atomic="true">
                <span key={index}>
                    “{review.short}” <strong>— {review.name}</strong>
                </span>
            </a>
            <button type="button" aria-label="Next review" onClick={() => move(1)}>
                <ArrowRight />
            </button>
        </div>
    );
}

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`shell ${styles.inner}`}>
                <Image
                    src="/media/me/upwork.png"
                    alt={site.name}
                    width={100}
                    height={100}
                    className="mb-5 rounded-full md:mb-6"
                    priority
                    unoptimized
                />
                <h1>
                    I build AI agents and{' '}
                    <span>
                        test what drives <i className="accent-italic text-gradient">growth.</i>
                    </span>
                </h1>
                <div className={styles.actions}>
                    <a href="#products" className="btn btn-primary">
                        See my work <ArrowUpRight size={16} />
                    </a>
                    <a href="#contact" className="btn btn-ghost">
                        Contact me
                    </a>
                </div>
                <div className={styles.proof}>
                    <TopRatedBadge />
                    <Workflow />
                </div>
                <ReviewPreview />
            </div>
        </section>
    );
}
