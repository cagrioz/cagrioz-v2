import { climb } from '../../data/experience';
import { ArrowUpRight } from '../ui/Icon';
import styles from './Sections.module.css';

export default function Timeline() {
    return (
        <section id="experience" className={styles.experience}>
            <div className={`shell ${styles.split}`}>
                <h2>Experience</h2>
                <ol>
                    {climb.map(({ org, period, role, note, url }) => (
                        <li key={org}>
                            <details>
                                <summary>
                                    <span className={styles.period}>{period}</span>
                                    <span>
                                        <strong>{org}</strong>
                                        <span className={styles.position}>{role}</span>
                                    </span>
                                    <span className={styles.indicator} aria-hidden="true" />
                                </summary>
                                <div className={styles.note}>
                                    <p>{note}</p>
                                    {url && (
                                        <a
                                            className="ulink mt-3"
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Upwork profile <ArrowUpRight size={15} />
                                        </a>
                                    )}
                                </div>
                            </details>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
