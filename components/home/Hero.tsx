import { ArrowUpRight } from '../ui/Icon';
import TopRatedBadge from '../ui/TopRatedBadge';
import Workflow from './Workflow';
import styles from './Studio.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`shell ${styles.inner}`}>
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
            </div>
        </section>
    );
}
