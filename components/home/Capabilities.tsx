import { capabilities } from '../../data/capabilities';
import ClaudeCode from '../ui/ClaudeCode';
import TechIcon from '../ui/TechIcon';
import Reveal from '../ui/Reveal';

export default function Capabilities() {
    return (
        <section className="py-20 md:py-24 bg-paper-sunk/60 border-y border-line">
            <div className="shell">
                <Reveal className="max-w-2xl">
                    <div className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                        <span className="eyebrow">What I do</span>
                    </div>
                    <h2 className="mt-5 font-display text-display-md text-ink">
                        How I help <span className="accent-italic text-gradient">product teams</span>
                    </h2>
                </Reveal>

                <div className="mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-3 rounded-4xl overflow-hidden border border-line bg-line">
                    {capabilities.map((c, i) => (
                        <Reveal
                            key={c.title}
                            delay={(i % 3) * 60}
                            className="bg-paper-raised p-7 md:p-8 transition-colors hover:bg-paper"
                        >
                            <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line bg-paper">
                                    <TechIcon name={c.icon} size={16} />
                                </span>
                                {c.title}
                            </h3>
                            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-body">{c.body}</p>
                        </Reveal>
                    ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <ClaudeCode />
                    <p className="text-sm text-ink-body">
                        I use it to explore implementations and write tests, then review each diff before it ships.
                    </p>
                </div>
            </div>
        </section>
    );
}
