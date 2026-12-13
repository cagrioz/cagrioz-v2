import { site } from '../../data/site';
import Workflow from './Workflow';
import styles from './Studio.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`shell ${styles.inner}`}>
                <h1>
                    <span>I build AI agents</span>{' '}
                    <span>
                        <span>and test what</span>{' '}
                        <span>
                            drives <i className="accent-italic">growth.</i>
                        </span>
                    </span>
                </h1>

                <div className={styles.lede}>
                    <p className={styles.intro}>
                        I built Sidely, a Google Ads agent that asks before it acts. I help SaaS teams turn trials
                        into paid subscriptions by A/B testing onboarding and checkout.
                    </p>
                    <div>
                        <div className={styles.actions}>
                            <a href="#products" className={`btn ${styles.cta}`}>
                                See the work
                            </a>
                            <a href="#contact" className={styles.contact}>
                                Contact me
                            </a>
                        </div>
                        <p className={styles.record}>
                            <a href={site.upwork.url} target="_blank" rel="noopener noreferrer">
                                {site.upwork.badge} on Upwork
                            </a>
                            <span>{site.years} in product engineering</span>
                        </p>
                    </div>
                </div>

                <Workflow />
            </div>
        </section>
    );
}
