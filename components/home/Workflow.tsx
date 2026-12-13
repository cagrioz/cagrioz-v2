import { useEffect, useState, type ReactNode } from 'react';
import { ClaudeSun } from '../ui/ClaudeCode';
import styles from './Studio.module.css';

/** How long each line stays. Every drawing finishes its gesture well inside this. */
const DWELL = 4800;

/** A loupe reads three lines of code, then passes them. */
function Review() {
    return (
        <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.5 6h14M2.5 12h9M2.5 18h11" stroke="#0f172a" strokeOpacity=".26" strokeWidth="1.7" />
            <g className={styles.loupe} stroke="#4f46e5" strokeWidth="1.8">
                <path d="m17.2 15.7 3.7 3.7" />
                <circle cx="13" cy="11.5" r="5.8" fill="#f7f9fc" />
                <path className={styles.tick} d="m10.6 11.7 1.7 1.7 3.2-3.6" pathLength={1} />
            </g>
        </svg>
    );
}

/** Two variants race. B starts behind and wins. */
function Experiment() {
    return (
        <svg viewBox="0 0 24 24">
            <defs>
                <linearGradient id="hero-variant-b" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#22d3ee" />
                    <stop offset=".5" stopColor="#6366f1" />
                    <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
            </defs>
            <rect
                className={styles.variantA}
                x="4"
                y="11"
                width="6.5"
                height="10.5"
                rx="2"
                fill="#0f172a"
                fillOpacity=".22"
            />
            <rect
                className={styles.variantB}
                x="13.5"
                y="2.5"
                width="6.5"
                height="19"
                rx="2"
                fill="url(#hero-variant-b)"
            />
        </svg>
    );
}

/** A cursor arrives at an empty button and presses it. */
function Conversion() {
    return (
        <svg viewBox="0 0 24 24" strokeLinejoin="round">
            <g className={styles.button}>
                <rect
                    x="1.5"
                    y="4.5"
                    width="19"
                    height="10.5"
                    rx="5.25"
                    fill="none"
                    stroke="#7c5cf6"
                    strokeWidth="1.7"
                />
                <rect className={styles.filled} x="1.5" y="4.5" width="19" height="10.5" rx="5.25" fill="#7c5cf6" />
            </g>
            <path
                className={styles.cursor}
                d="m12.2 9.8 9.6 3.8-4.1 1.8-1.8 4.1z"
                fill="#0f172a"
                stroke="#f7f9fc"
                strokeWidth="1.5"
                paintOrder="stroke"
            />
        </svg>
    );
}

const activities: { verb: string; subject: string; art: ReactNode }[] = [
    { verb: 'Coding with', subject: 'Claude Code', art: <ClaudeSun /> },
    { verb: 'Reviewing code with', subject: 'Codex', art: <Review /> },
    { verb: 'Running', subject: 'CRO experiments', art: <Experiment /> },
    { verb: 'Optimizing', subject: 'checkout', art: <Conversion /> },
];

/**
 * One quiet line about the working day. All the activities share a single grid
 * cell, so the line is always as wide as its longest entry and nothing moves.
 *
 * Hover or keyboard focus pauses it and a click holds it. With reduced motion it
 * stays still, and a click steps to the next activity instead.
 */
export default function Workflow() {
    const [step, setStep] = useState(0);
    const [held, setHeld] = useState(false);
    const [over, setOver] = useState(false);
    const [still, setStill] = useState(false);
    const paused = held || over;

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => setStill(query.matches);
        sync();
        query.addEventListener('change', sync);
        return () => query.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        if (paused || still) return;
        const timer = setTimeout(() => setStep((s) => s + 1), DWELL);
        return () => clearTimeout(timer);
    }, [step, paused, still]);

    function press() {
        if (still) {
            setStep((s) => s + 1);
            return;
        }
        // Resuming should be immediate, even with the pointer still on the line.
        if (held) setOver(false);
        setHeld(!held);
    }

    const current = step % activities.length;
    const previous = step === 0 ? -1 : (step - 1) % activities.length;

    return (
        <div className={`${styles.activity} ${paused ? styles.paused : ''} ${held ? styles.held : ''}`}>
            <p className="sr-only">
                Most days I’m coding with Claude Code, reviewing code with Codex, running CRO experiments and
                optimizing checkout.
            </p>

            <div className={styles.stage} aria-hidden="true">
                {activities.map(({ verb, subject, art }, i) => (
                    <div
                        key={subject}
                        className={`${styles.item} ${i === current ? styles.on : i === previous ? styles.was : ''}`}
                    >
                        <span className={styles.art}>{art}</span>
                        <span className={styles.words}>
                            {verb} <b>{subject}</b>
                        </span>
                        <svg className={styles.glyph} viewBox="0 0 10 10" fill="currentColor">
                            <path
                                d={still ? 'M3 1l5 4-5 4z' : held ? 'M2 .8v8.4L9 5z' : 'M2 1h2v8H2zM6 1h2v8H6z'}
                            />
                        </svg>
                    </div>
                ))}
            </div>

            <button
                type="button"
                className={styles.control}
                aria-label={
                    still ? 'Show next activity' : held ? 'Resume activity animation' : 'Pause activity animation'
                }
                onClick={press}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setOver(true)}
                onPointerLeave={() => setOver(false)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setOver(true)}
                onBlur={() => setOver(false)}
            />
        </div>
    );
}
