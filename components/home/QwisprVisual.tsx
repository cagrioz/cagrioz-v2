import Image from 'next/image';

/**
 * Qwispr ships no product screenshots, so instead of faking one we render an
 * honest representation of its real output: the structured guidance card the
 * model streams back (say / ask / watch-out), drawn in this site's own style.
 */
export default function QwisprVisual() {
    return (
        <div className="relative rounded-2xl bg-noir p-6 sm:p-8 overflow-hidden">
            <div
                className="absolute -top-24 -right-16 h-56 w-56 rounded-full blur-3xl opacity-40"
                style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
                aria-hidden="true"
            />
            <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <Image src="/media/qwispr/avatar.png" alt="" width={28} height={28} className="h-7 w-7" />
                    <span className="font-mono text-xs tracking-widest uppercase text-bone-muted">Live guidance</span>
                </div>
                <span className="font-mono text-[0.65rem] text-bone-muted">only you see this</span>
            </div>

            <div className="relative mt-6 space-y-3">
                <div className="rounded-xl border border-bone-line bg-noir-raised p-4">
                    <span className="font-mono text-[0.62rem] tracking-widest uppercase text-emerald-400">Say this</span>
                    <p className="mt-1.5 text-sm text-bone leading-snug">
                        “Before we talk price — what would make this an easy yes for your team?”
                    </p>
                </div>
                <div className="rounded-xl border border-bone-line bg-noir-raised p-4">
                    <span className="font-mono text-[0.62rem] tracking-widest uppercase" style={{ color: '#8B5CF6' }}>
                        Ask this
                    </span>
                    <p className="mt-1.5 text-sm text-bone leading-snug">
                        They mentioned a Q3 deadline twice — ask who owns that timeline.
                    </p>
                </div>
                <div className="rounded-xl border border-bone-line bg-noir-raised p-4">
                    <span className="font-mono text-[0.62rem] tracking-widest uppercase text-amber-400">Watch out</span>
                    <p className="mt-1.5 text-sm text-bone leading-snug">
                        Budget objection incoming — you haven’t anchored value yet.
                    </p>
                </div>
            </div>

            <div className="relative mt-5 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulseDot" />
                <span className="font-mono text-[0.65rem] text-bone-muted">Qwispr is listening — responds in &lt; 2s</span>
            </div>
        </div>
    );
}
