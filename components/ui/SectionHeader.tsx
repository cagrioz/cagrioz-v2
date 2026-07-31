import Reveal from './Reveal';

export default function SectionHeader({
    label,
    title,
    lead,
    tone = 'ink',
    center = false,
}: {
    label: string;
    title: string;
    lead?: string;
    tone?: 'ink' | 'bone';
    center?: boolean;
}) {
    const muted = tone === 'bone' ? 'text-bone-muted' : 'text-ink-muted';
    const heading = tone === 'bone' ? 'text-bone' : 'text-ink';
    return (
        <Reveal className={center ? 'max-w-2xl mx-auto text-center' : 'max-w-3xl'}>
            <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                <span className={`eyebrow ${muted}`}>{label}</span>
            </div>
            <h2 className={`mt-5 font-display text-display-md ${heading}`}>{title}</h2>
            {lead && (
                <p className={`mt-5 text-lg leading-relaxed ${tone === 'bone' ? 'text-bone-muted' : 'text-ink-body'}`}>
                    {lead}
                </p>
            )}
        </Reveal>
    );
}
