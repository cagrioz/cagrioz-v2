import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './Studio.module.css';

/**
 * One line of code, corrected like a printer's proof. Claude Code drafts it,
 * Codex marks an insertion, and the line opens to take it once Cagri agrees.
 *
 * The plain markup is the finished proof. `play` only adds the route to it, so
 * reduced motion and "Skip" both land on the same frame.
 */
type State = 'play' | 'wait' | 'done';

export default function Workflow() {
    const figure = useRef<HTMLElement>(null);
    const [state, setState] = useState<State>('play');

    // The sequence starts with the first paint. If the proof is still below the
    // fold (phones), hold it at the first frame until it scrolls into view.
    useEffect(() => {
        const el = figure.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setState('done');
            return;
        }
        let first = true;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry && entry.intersectionRatio >= 0.5) {
                    // Hydration can arrive after the sequence has already ended.
                    const ended =
                        first && el.getAnimations({ subtree: true }).every((a) => a.playState === 'finished');
                    setState((s) => (ended ? 'done' : s === 'wait' ? 'play' : s));
                    observer.disconnect();
                } else if (first) {
                    setState('wait');
                }
                first = false;
            },
            { threshold: 0.5 },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const motion = state === 'done' ? '' : state === 'wait' ? `${styles.play} ${styles.wait}` : styles.play;

    return (
        <figure ref={figure} className={styles.proof}>
            <figcaption className={styles.task}>
                <span>Sidely example · When to pause a keyword</span>
                <button type="button" onClick={() => setState(state === 'done' ? 'play' : 'done')}>
                    {state === 'done' ? 'Replay' : 'Skip'}
                </button>
            </figcaption>

            {/* Entering or leaving `wait` remounts this, which rewinds the sequence. */}
            <div key={state === 'wait' ? 'wait' : 'live'} className={motion}>
                <code className={styles.code}>
                    <span className={styles.draft}>{'if (noLeads'}</span>
                    <span className={styles.insert}>
                        <span className={styles.word}>{' && approved'}</span>
                        <span className={styles.hand} aria-hidden="true">
                            {'&& approved'}
                        </span>
                        <svg className={styles.caret} viewBox="0 0 24 18" fill="none" aria-hidden="true">
                            <path d="M2 16.2C6 11.4 9.4 6.4 11.8 1.6c2.5 5.2 5.9 10 10.4 14" pathLength={1} />
                        </svg>
                        <span className={styles.rule} aria-hidden="true" onAnimationEnd={() => setState('done')} />
                    </span>
                    <span className={styles.close}>)</span>
                    <span className={styles.call}>{' pause(keyword)'}</span>
                </code>

                <ol className={styles.notes}>
                    <li>
                        <p className={styles.who}>
                            <strong>Claude Code</strong>
                        </p>
                        <p className={styles.says}>Drafts the rule for zero leads.</p>
                    </li>
                    <li>
                        <p className={styles.who}>
                            <strong>Codex</strong>
                        </p>
                        <p className={styles.says}>Reviews the code and flags a gap.</p>
                    </li>
                    <li>
                        <Image src="/media/me/headshot.jpg" alt="" width={52} height={52} sizes="52px" priority />
                        <div>
                            <p className={styles.who}>
                                <strong>Cagri</strong>
                            </p>
                            <p className={styles.says}>Requires the owner’s approval.</p>
                        </div>
                    </li>
                </ol>
            </div>
        </figure>
    );
}
