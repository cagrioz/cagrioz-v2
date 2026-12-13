import Image from 'next/image';
import { site } from '../../data/site';
import { ArrowUpRight } from '../ui/Icon';
import TopRatedBadge from '../ui/TopRatedBadge';
import DecisionDemo from './DecisionDemo';
import styles from './Studio.module.css';

function Signal() {
    return (
        <svg aria-hidden="true" className={styles.signal} viewBox="0 0 1120 790" fill="none">
            <defs>
                <linearGradient id="signal" x1="0" y1=".6" x2="1" y2=".18">
                    <stop stopColor="#22d3ee" stopOpacity="0" />
                    <stop offset=".24" stopColor="#22c6ee" />
                    <stop offset=".52" stopColor="#5266f6" />
                    <stop offset=".78" stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>
            </defs>
            <g stroke="url(#signal)" strokeWidth="1.1" opacity=".5" className={styles.waves}>
                {Array.from({ length: 40 }, (_, i) => (
                    <path
                        key={i}
                        d={`M0 ${342 + i * 4} C210 ${312 - i * 8} 214 ${786 + i * 2} 511 ${663 - i * 3} S807 ${-142 + i * 13} 1120 ${263 + i * 7}`}
                    />
                ))}
            </g>
        </svg>
    );
}

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`shell ${styles.inner}`}>
                <div className={styles.copy}>
                    <div className={styles.identity}>
                        <Image
                            src="/media/me/headshot.jpg"
                            alt="Cagri Ozarpaci"
                            priority
                            width={56}
                            height={56}
                            className="rounded-full object-cover h-14 w-14"
                            sizes="56px"
                        />
                        <div>
                            <p className="text-ink font-semibold tracking-tight text-lg">{site.name}</p>
                            <p className="text-ink-body text-sm">Full Stack AI &amp; Growth Engineer</p>
                        </div>
                    </div>
                    <h1>
                        <span>I build AI agents</span> <span>and test what</span>{' '}
                        <span>
                            drives <i className="accent-italic text-gradient">growth.</i>
                        </span>
                    </h1>
                    <p className={styles.intro}>
                        I built Sidely to review Google Ads accounts. I also help SaaS teams find where customers
                        drop off and run A/B tests to improve conversion.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                        <a href="#products" className="btn btn-primary">
                            See the work <ArrowUpRight size={16} />
                        </a>
                        <a href="#contact" className="btn btn-ghost">
                            Contact me
                        </a>
                    </div>
                    <div className={styles.proof}>
                        <TopRatedBadge />
                        <p className="text-sm font-medium text-ink">
                            9 years<span className="hidden sm:inline"> in product engineering</span>
                            <span className="sm:hidden"> in tech</span>
                            <span className="block text-xs text-ink-muted mt-1">
                                React · Next.js<span> · Node.js</span>
                            </span>
                        </p>
                    </div>
                </div>
                <div className={styles.stage}>
                    <Signal />
                    <DecisionDemo />
                </div>
            </div>
        </section>
    );
}
