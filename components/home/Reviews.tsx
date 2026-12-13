import { useState } from 'react';
import { reviews } from '../../data/reviews';
import { site } from '../../data/site';
import { ArrowUpRight } from '../ui/Icon';
import styles from './Sections.module.css';

export default function Reviews() {
    const [index, setIndex] = useState(0);
    const review = reviews[index];
    if (!review) return null;

    return (
        <section id="reviews" className={styles.reviews} aria-label="Client reviews">
            <div className={`shell ${styles.split}`}>
                <div>
                    <h2>
                        Client <i className="accent-italic">notes</i>
                    </h2>
                    <a
                        className="ulink mt-4 text-sm"
                        href={site.upwork.url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {site.upwork.jss} on Upwork <ArrowUpRight size={15} />
                    </a>
                </div>
                <div>
                    <figure aria-live="polite" aria-atomic="true">
                        <blockquote>“{review.quote}”</blockquote>
                        <figcaption>
                            {review.name} <span>{review.role}</span>
                        </figcaption>
                    </figure>
                    <div className={styles.controls}>
                        <button
                            type="button"
                            aria-label="Previous review"
                            onClick={() => setIndex((index + reviews.length - 1) % reviews.length)}
                        >
                            ←
                        </button>
                        <span>
                            {index + 1} / {reviews.length}
                        </span>
                        <button
                            type="button"
                            aria-label="Next review"
                            onClick={() => setIndex((index + 1) % reviews.length)}
                        >
                            →
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
