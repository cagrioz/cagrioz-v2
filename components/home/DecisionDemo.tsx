import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { change, planned, previousSpend, rateA, rateB, readTest, spend, weeklySpend } from '../../lib/demo';
import styles from './Studio.module.css';

const format = (value: number) => value.toLocaleString('en-US');

const pp = (v: number) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(2);

function Chart() {
    const chartY = (value: number) => 104 - value * 0.285;
    const points = (data: number[]) => data.map((value, i) => [8 + i * 70, chartY(value)].join(',')).join(' L');
    const current = 'M' + points(spend);
    return (
        <div className={styles.chart}>
            <svg
                viewBox="0 0 436 110"
                role="img"
                aria-label="Ad spend was $1,380 this week versus $1,000 last week. The increase came in the last three days."
            >
                <defs>
                    <linearGradient id="spend-stroke">
                        <stop stopColor="#00bcd7" />
                        <stop offset=".52" stopColor="#5866ea" />
                        <stop offset="1" stopColor="#8240ec" />
                    </linearGradient>
                    <linearGradient id="spend-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop stopColor="#8b5cf6" stopOpacity=".24" />
                        <stop offset="1" stopColor="#6366f1" stopOpacity=".01" />
                    </linearGradient>
                </defs>
                {[16, 56, 96].map((y) => (
                    <path key={y} d={`M8 ${y}H428`} stroke="#e2e8f0" strokeDasharray="3 4" />
                ))}
                <path d={current + ' L428 104 H8Z'} fill="url(#spend-fill)" />
                <path
                    d={'M' + points(previousSpend)}
                    stroke="#91a2bb"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                    fill="none"
                />
                <path
                    d={current}
                    stroke="url(#spend-stroke)"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    fill="none"
                    pathLength={1}
                    className={styles.draw}
                />
                {spend.map((value, i) => (
                    <circle
                        key={i}
                        cx={8 + i * 70}
                        cy={chartY(value)}
                        r={i === 6 ? 5.5 : 3.6}
                        fill={i < 3 ? '#259acf' : '#7252ee'}
                        stroke="white"
                        strokeWidth="2"
                    >
                        <title>{`Day ${i + 1} · $${value} vs $${previousSpend[i]}`}</title>
                    </circle>
                ))}
            </svg>
            <div className={styles.legend}>
                <span>This week</span>
                <span>Previous week</span>
            </div>
        </div>
    );
}

type Choice = 'pending' | 'checking' | 'approved' | 'kept';
const decisions = {
    pending: [
        'Exclude “free template”?',
        'This search spent $310 without generating a lead for your paid templates.',
    ],
    checking: ['Simulating the check…', 'Checking the updated list of negative keywords.'],
    approved: [
        'Example exclusion applied',
        '“free template” is now a negative keyword in this example. The campaign budget stays the same.',
    ],
    kept: ['Search term kept', 'The agent leaves targeting unchanged. Review the term again after more searches.'],
};

function AdsDemo() {
    const [choice, setChoice] = useState<Choice>('pending');
    const action = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (choice !== 'checking') return;
        const id = window.setTimeout(() => setChoice('approved'), 850);
        return () => window.clearTimeout(id);
    }, [choice]);
    return (
        <div className={styles.body}>
            <div className={styles.line}>
                <div className={styles.brand}>
                    <Image src="/media/sidely/icon-2026.png" width={26} height={26} alt="" />
                    Sidely
                </div>
                <span className={styles.context}>Google Ads · Week over week</span>
            </div>
            <div className={styles.kpis}>
                <div>
                    <span>Ad spend</span>
                    <strong>${format(weeklySpend)}</strong>
                    <em>+{change}%</em>
                </div>
                <div>
                    <span>Leads</span>
                    <strong>25</strong>
                    <em>Unchanged</em>
                </div>
            </div>
            <Chart />
            <div className={styles.decision}>
                <div aria-live="polite" aria-atomic="true">
                    <div key={choice} className={styles.appear}>
                        <h3>{decisions[choice][0]}</h3>
                        <p>{decisions[choice][1]}</p>
                    </div>
                </div>
                <div className={styles.actions}>
                    <button
                        type="button"
                        ref={action}
                        aria-disabled={choice === 'checking'}
                        onClick={() => {
                            if (choice === 'checking') return;
                            setChoice(choice === 'pending' ? 'checking' : 'pending');
                        }}
                    >
                        {choice === 'pending'
                            ? 'Approve exclusion'
                            : choice === 'checking'
                              ? 'Checking…'
                              : 'Reset demo'}
                    </button>
                    {choice === 'pending' && (
                        <button
                            type="button"
                            onClick={() => {
                                setChoice('kept');
                                action.current?.focus({ preventScroll: true });
                            }}
                        >
                            Keep term
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

const testCopy = {
    wait: ['Keep testing', 'The interval still includes zero. The apparent lift could be random variation.'],
    early: [
        'Promising, but early',
        'Stopping early risks a false positive. Wait for the planned 18,000 visitors per version.',
    ],
    ready: [
        'Ready for review',
        'The planned sample is in. Check revenue and refunds before rolling out version B.',
    ],
};

function ExperimentDemo() {
    const [visitors, setVisitors] = useState(10000);
    const { low, high, difference, state } = readTest(visitors);
    // -2 to +3 percentage points leaves room for the widest interval.
    const position = (v: number) => ((v + 2) / 5) * 100 + '%';
    return (
        <div className={styles.body}>
            <div className={styles.line}>
                <div className={styles.brand}>Checkout test</div>
                <span className={styles.context}>Fixed example rates</span>
            </div>
            <div className={styles.kpis}>
                {[rateA, rateB].map((rate, index) => (
                    <div key={rate}>
                        <span>{index === 0 ? 'A · Original' : 'B · New checkout'}</span>
                        <strong>{(rate * 100).toFixed(1)}%</strong>
                        <em>{format(Math.round(rate * visitors))} sales</em>
                    </div>
                ))}
            </div>
            <div
                className={styles.interval}
                aria-label="95% confidence interval for the conversion rate difference in percentage points"
                role="group"
            >
                <div className={styles.line}>
                    <span>95% interval · B − A</span>
                    <b>
                        {pp(low)} to {pp(high)} <abbr title="percentage points">pp</abbr>
                    </b>
                </div>
                <div className={styles.axis} aria-hidden="true">
                    <div style={{ left: position(low), width: ((high - low) / 5) * 100 + '%' }} />
                    <b style={{ left: position(difference) }} />
                </div>
                <div className={styles.line}>
                    <span>−2 pp</span>
                    <span className={styles.zero}>No change</span>
                    <span>+3 pp</span>
                </div>
            </div>
            <div className={styles.decision}>
                <div aria-live="polite" aria-atomic="true">
                    <div key={state} className={styles.appear}>
                        <h3>{testCopy[state][0]}</h3>
                        <p>{testCopy[state][1]}</p>
                    </div>
                </div>
                <label className={styles.range}>
                    <span className={styles.line}>
                        Visitors per version{' '}
                        <b>
                            {format(visitors)} / {format(planned)}
                        </b>
                    </span>
                    <input
                        type="range"
                        aria-label="Visitors per version"
                        aria-valuetext={`${format(visitors)} visitors per version`}
                        min="2000"
                        max={planned}
                        step="500"
                        value={visitors}
                        onChange={(e) => setVisitors(Number(e.currentTarget.value))}
                    />
                </label>
            </div>
        </div>
    );
}

export default function DecisionDemo() {
    const [ads, setAds] = useState(true);
    return (
        <section aria-label="Interactive examples with simulated data" className={styles.demo} id="demo">
            <div className={styles.demoTop}>
                <div role="group" aria-label="Choose an example">
                    <button type="button" aria-pressed={ads} onClick={() => setAds(true)}>
                        AI agent
                    </button>
                    <button type="button" aria-pressed={!ads} onClick={() => setAds(false)}>
                        A/B test
                    </button>
                </div>
                <span>Sample data</span>
            </div>
            {ads ? <AdsDemo /> : <ExperimentDemo />}
        </section>
    );
}
