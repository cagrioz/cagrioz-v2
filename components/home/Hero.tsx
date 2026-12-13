import Image from 'next/image';
import { site } from '../../data/site';
import Workflow from './Workflow';
import styles from './Studio.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`shell ${styles.inner}`}>
                <div className={styles.copy}>
                    <h1>
                        <span>I build AI</span> <span>products and</span>{' '}
                        <span>
                            help them <i className="accent-italic">sell.</i>
                        </span>
                    </h1>

                    <p className={styles.intro}>
                        I’m Cagri, a full-stack AI and growth engineer. I built Sidely, a Google Ads agent, and I
                        run A/B tests on SaaS onboarding and checkout.
                    </p>

                    <div className={styles.actions}>
                        <a href="#products" className={`btn ${styles.cta}`}>
                            See the work
                        </a>
                        <p className={styles.record}>
                            <a href={site.upwork.url} target="_blank" rel="noopener noreferrer">
                                {site.upwork.badge} on Upwork
                            </a>
                            <span>{site.years} shipping products</span>
                        </p>
                    </div>

                    <Workflow />
                </div>

                <div className={styles.portrait}>
                    <Image
                        src="/media/me/headshot.jpg"
                        alt="Cagri Ozarpaci"
                        fill
                        priority
                        quality={92}
                        sizes="(max-width: 767px) 84px, (max-width: 1023px) 33vw, 368px"
                    />
                </div>
            </div>
        </section>
    );
}
