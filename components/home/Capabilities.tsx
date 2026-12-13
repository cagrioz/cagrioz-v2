import { capabilities } from '../../data/capabilities';
import styles from './Sections.module.css';

export default function Capabilities() {
    return (
        <section className={styles.services}>
            <div className={`shell ${styles.split}`}>
                <h2>
                    What I <i className="accent-italic">do</i>
                </h2>
                <dl className={styles.skills}>
                    {capabilities.map(({ title, body }) => (
                        <div key={title}>
                            <dt>{title}</dt>
                            <dd>{body}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
