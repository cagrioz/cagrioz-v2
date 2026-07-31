import type { ReactNode, SVGProps } from 'react';

/**
 * Tech-stack glyphs for the chips under each product / engagement.
 *
 * These render at 13–16px, so every mark is drawn from primitives inside a strict
 * 24×24 box: recognisable silhouette + correct brand colour beats path fidelity at
 * this size, and it keeps the whole set weight-consistent. `mono: true` means the
 * glyph inherits `currentColor` (used for concept glyphs like RAG or SSE) instead
 * of carrying its own brand colour.
 */

type Glyph = { node: ReactNode; mono?: boolean };

/* ── Shared concept glyphs ───────────────────────────────────────────────── */

const sparkle = (
    <>
        <path
            d="M12 2.6c.7 3.9 1.9 5.8 5.6 6.6-3.7.8-4.9 2.7-5.6 6.6-.7-3.9-1.9-5.8-5.6-6.6 3.7-.8 4.9-2.7 5.6-6.6Z"
            fill="currentColor"
        />
        <path
            d="M18.4 14.6c.4 2 1 3 2.9 3.4-1.9.4-2.5 1.4-2.9 3.4-.4-2-1-3-2.9-3.4 1.9-.4 2.5-1.4 2.9-3.4Z"
            fill="currentColor"
            opacity=".65"
        />
        <path
            d="M6.1 15.8c.3 1.5.7 2.2 2.1 2.5-1.4.3-1.8 1-2.1 2.5-.3-1.5-.7-2.2-2.1-2.5 1.4-.3 1.8-1 2.1-2.5Z"
            fill="currentColor"
            opacity=".45"
        />
    </>
);

const db = (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <ellipse cx="12" cy="6" rx="7.2" ry="3.2" />
        <path d="M4.8 6v12c0 1.77 3.22 3.2 7.2 3.2s7.2-1.43 7.2-3.2V6" />
        <path d="M4.8 12c0 1.77 3.22 3.2 7.2 3.2s7.2-1.43 7.2-3.2" />
    </g>
);

/** Anything unmatched falls back to a generic code glyph. */
const FALLBACK: Glyph = {
    node: (
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8.4 7.6 3.6 12l4.8 4.4M15.6 7.6 20.4 12l-4.8 4.4M13.4 4.6l-2.8 14.8" />
        </g>
    ),
    mono: true,
};

const glyphs: Record<string, Glyph> = {
    /* ── AI labs & models ──────────────────────────────────────────────── */

    // Anthropic / Claude — the radial sunburst
    anthropic: {
        node: (
            <g fill="#D97757">
                {Array.from({ length: 12 }).map((_, i) => (
                    <rect
                        key={i}
                        x="11.05"
                        y={i % 2 === 0 ? 1.6 : 3.4}
                        width="1.9"
                        height={i % 2 === 0 ? 8.6 : 6.8}
                        rx=".95"
                        transform={`rotate(${i * 30} 12 12)`}
                    />
                ))}
            </g>
        ),
    },

    // OpenAI — the blossom knot
    openai: {
        node: (
            <path
                fill="#0F172A"
                d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073Zm-9.022 12.608a4.476 4.476 0 0 1-2.876-1.04l.142-.081 4.778-2.758a.795.795 0 0 0 .393-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.495 4.494Zm-9.66-4.125a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.758a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.499 4.499 0 0 1-6.14-1.646ZM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973v5.65a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872Zm16.597 3.855-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667Zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66ZM8.307 12.863l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.454l-.142.081-4.778 2.758a.795.795 0 0 0-.393.681Zm1.098-2.365 2.602-1.5 2.607 1.5v3l-2.597 1.5-2.607-1.5Z"
            />
        ),
    },

    // Cursor — isometric cube
    cursor: {
        node: (
            <g stroke="#0F172A" strokeWidth="1.5" strokeLinejoin="round" fill="none">
                <path d="M12 2.4 21 7.5v9L12 21.6 3 16.5v-9L12 2.4Z" />
                <path d="M12 12 21 7.5M12 12l-9-4.5M12 12v9.6" opacity=".55" />
            </g>
        ),
    },

    openrouter: {
        node: (
            <g fill="none" stroke="#6366F1" strokeWidth="1.7" strokeLinecap="round">
                <path d="M3.4 8.4h4.2l3.4 3.6h3.6M3.4 15.6h4.2l3.4-3.6" />
                <circle cx="18.2" cy="12" r="2.6" fill="#6366F1" stroke="none" />
            </g>
        ),
    },

    deepgram: {
        node: (
            <g stroke="#13EF93" strokeWidth="2" strokeLinecap="round">
                <path d="M4 10.5v3M8 7.5v9M12 4.5v15M16 8.5v7M20 11v2" />
            </g>
        ),
    },

    /* ── Frontend ──────────────────────────────────────────────────────── */

    nextjs: {
        node: (
            <>
                <circle cx="12" cy="12" r="10.4" fill="#0F172A" />
                <path d="M8.5 7.3h1.9l6.6 9.4-1.6 1.1-5.1-7.3v7.2H8.5V7.3Z" fill="#fff" />
                <path d="M14.4 7.3h1.5v6.3l-1.5-2.1V7.3Z" fill="#fff" />
            </>
        ),
    },

    react: {
        node: (
            <>
                <g fill="none" stroke="#61DAFB" strokeWidth="1.35">
                    <ellipse cx="12" cy="12" rx="10.3" ry="3.95" />
                    <ellipse cx="12" cy="12" rx="10.3" ry="3.95" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="10.3" ry="3.95" transform="rotate(120 12 12)" />
                </g>
                <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
            </>
        ),
    },

    typescript: {
        node: (
            <>
                <rect x="1.4" y="1.4" width="21.2" height="21.2" rx="3" fill="#3178C6" />
                {/* T then S — order matters, the mark reads "TS" */}
                <path d="M13.1 11.2v1.9h2.8v7.2h2.2v-7.2h2.8v-1.9h-7.8Z" fill="#fff" transform="translate(-9.9 0)" />
                <path
                    d="M11.6 17.4c0-1.5-.85-2.35-2.75-3.05-1.15-.45-1.5-.7-1.5-1.2 0-.42.35-.75 1-.75.72 0 1.35.28 1.95.8l1.1-1.55c-.8-.72-1.85-1.1-3.05-1.1-1.95 0-3.25 1.1-3.25 2.72 0 1.5.95 2.3 2.65 2.92 1.2.45 1.55.72 1.55 1.25 0 .5-.42.82-1.15.82-.9 0-1.7-.4-2.35-1.05l-1.2 1.5c.85.95 2.15 1.45 3.5 1.45 2.1 0 3.5-1.05 3.5-2.76Z"
                    fill="#fff"
                    transform="translate(9.1 0)"
                />
            </>
        ),
    },

    tailwind: {
        node: (
            <path
                d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12 4.8ZM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.665 17.818 9.026 19.2 12 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6 12Z"
                fill="#38BDF8"
            />
        ),
    },

    vite: {
        node: (
            <>
                <path d="M22 4.6 12.8 21.3c-.32.58-1.14.58-1.46 0L2 4.6l9.35 1.9L22 4.6Z" fill="#646CFF" />
                <path d="M15.2 2.5 9 3.75 8.66 9.5l2.1-.42-.9 3.6 4.9-6.1-2.6.52L15.2 2.5Z" fill="#FFD62E" />
            </>
        ),
    },

    vercel: { node: <path d="M12 3 22.4 21H1.6L12 3Z" fill="#0F172A" /> },

    /* ── Backend & infra ───────────────────────────────────────────────── */

    node: {
        node: (
            <>
                <path
                    d="M12 1.8 21.5 7v10L12 22.2 2.5 17V7L12 1.8Z"
                    fill="none"
                    stroke="#5FA04E"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                />
                <path
                    d="M8.6 9.1h1.5l3.5 5.1V9.1h1.5v6.6h-1.5l-3.5-5.1v5.1H8.6V9.1Z"
                    fill="#5FA04E"
                />
            </>
        ),
    },

    express: {
        node: (
            <g fill="none" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round">
                <rect x="2.6" y="4.2" width="18.8" height="6.2" rx="2" />
                <rect x="2.6" y="13.6" width="18.8" height="6.2" rx="2" />
                <path d="M6.2 7.3h.01M6.2 16.7h.01" strokeWidth="2.4" />
            </g>
        ),
    },

    firebase: {
        node: (
            <>
                <path d="M4 17.6 6.2 3.3c.1-.62.93-.76 1.22-.2l2.3 4.4L4 17.6Z" fill="#FFA000" />
                <path
                    d="M20 17.6 18.3 7.4c-.1-.6-.86-.78-1.2-.28L4 17.6l7.2 4.05c.5.28 1.1.28 1.6 0L20 17.6Z"
                    fill="#F57C00"
                />
                <path d="M13.5 8.4 11.3 4.3c-.28-.5-1-.5-1.28 0L4 17.6 13.5 8.4Z" fill="#FFCA28" />
            </>
        ),
    },

    supabase: {
        node: (
            <path
                d="M13.1 22.4c-.6.76-1.82.34-1.82-.63V14.9H5.35c-1.02 0-1.57-1.18-.9-1.94L10.9 1.6c.6-.76 1.82-.34 1.82.63V9.1h5.93c1.02 0 1.57 1.18.9 1.94L13.1 22.4Z"
                fill="#3ECF8E"
            />
        ),
    },

    postgres: { node: db, mono: true },

    docker: {
        node: (
            <g fill="#2496ED">
                <rect x="3.2" y="10.4" width="3.1" height="2.9" rx=".5" />
                <rect x="6.9" y="10.4" width="3.1" height="2.9" rx=".5" />
                <rect x="10.6" y="10.4" width="3.1" height="2.9" rx=".5" />
                <rect x="6.9" y="6.9" width="3.1" height="2.9" rx=".5" />
                <rect x="10.6" y="6.9" width="3.1" height="2.9" rx=".5" />
                <rect x="10.6" y="3.4" width="3.1" height="2.9" rx=".5" />
                <path d="M2.2 14.6h16.3c-.5 3.6-3.5 6.4-8 6.4-4.6 0-7.6-2.4-8.3-6.4Z" />
                <path
                    d="M15.6 12.1c1.6-1.4 3.9-1.1 5.4.2-1.1 1.9-3.6 2-5.4-.2Z"
                    opacity=".85"
                />
            </g>
        ),
    },

    graphql: {
        node: (
            <>
                <g stroke="#E10098" strokeWidth="1.3" fill="none">
                    <path d="M12 3.4 20 8v8l-8 4.6L4 16V8l8-4.6Z" />
                    <path d="M12 3.4 4 16M12 3.4 20 16M4 8h16" />
                </g>
                <g fill="#E10098">
                    <circle cx="12" cy="3.4" r="1.9" />
                    <circle cx="20" cy="8" r="1.9" />
                    <circle cx="20" cy="16" r="1.9" />
                    <circle cx="12" cy="20.6" r="1.9" />
                    <circle cx="4" cy="16" r="1.9" />
                    <circle cx="4" cy="8" r="1.9" />
                </g>
            </>
        ),
    },

    telegram: {
        node: (
            <>
                <circle cx="12" cy="12" r="10.4" fill="#29A9EB" />
                <path
                    d="M6.3 11.9 16.4 8c.47-.17.88.11.73.82l-1.72 8.1c-.12.57-.46.71-.93.44l-2.57-1.9-1.24 1.2c-.14.14-.25.25-.51.25l.18-2.6 4.74-4.28c.2-.18-.05-.28-.32-.1l-5.86 3.69-2.53-.79c-.55-.17-.56-.55.11-.82Z"
                    fill="#fff"
                />
            </>
        ),
    },

    /* ── Commerce, growth, QA ──────────────────────────────────────────── */

    shopify: {
        node: (
            <>
                <path
                    d="M4.6 7.2h14.8l1.3 13.1a1.4 1.4 0 0 1-1.4 1.5H4.7a1.4 1.4 0 0 1-1.4-1.5L4.6 7.2Z"
                    fill="#95BF47"
                />
                <path
                    d="M8.4 9.4V7a3.6 3.6 0 0 1 7.2 0v2.4"
                    fill="none"
                    stroke="#5E8E3E"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                />
            </>
        ),
    },

    growthbook: {
        node: (
            <g fill="none" stroke="#7B45E7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3.4 18.4 9 12.2l3.6 3.2 7.5-8.4" />
                <path d="M15.6 6.6h4.9v4.9" />
            </g>
        ),
    },

    sentry: {
        node: (
            <path
                d="M11.2 3.1c.4-.7 1.4-.7 1.8 0l8.6 15c.4.7-.1 1.6-.9 1.6h-2.9c0-4.5-2.3-8.5-5.9-10.6l-1.7 3c2.5 1.6 4.1 4.4 4.1 7.6H10c0-1.9-1-3.6-2.5-4.5l-1.7 3c.5.3.9.9.9 1.5H3.3c-.8 0-1.3-.9-.9-1.6l8.8-15Z"
                fill="#362D59"
            />
        ),
    },

    jest: {
        node: (
            <g fill="none" stroke="#C21325" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.5 2.6h5M10.2 2.6v6.1L5.5 17.9c-.8 1.5.3 3.3 2 3.3h9c1.7 0 2.8-1.8 2-3.3l-4.7-9.2V2.6" />
                <path d="M7.6 14.4h8.8" />
            </g>
        ),
    },

    lemonsqueezy: {
        node: (
            <>
                <ellipse cx="12" cy="13" rx="7.6" ry="8" transform="rotate(-32 12 13)" fill="#FFC233" />
                <path d="M16.4 4.2c1.4-1.1 3.2-1.2 4.4-.4-.8 1.5-2.7 2.1-4.4.4Z" fill="#63B672" />
            </>
        ),
    },

    /* ── Concepts (inherit currentColor) ───────────────────────────────── */

    ai: { node: sparkle, mono: true },

    rag: {
        node: (
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <ellipse cx="8.4" cy="6" rx="5.6" ry="2.6" />
                <path d="M2.8 6v9.6c0 1.44 2.5 2.6 5.6 2.6 .6 0 1.2-.05 1.75-.13" />
                <path d="M2.8 10.8c0 1.44 2.5 2.6 5.6 2.6" />
                <path d="M16.6 11.4c.5 2.6 1.3 3.8 3.9 4.3-2.6.5-3.4 1.7-3.9 4.3-.5-2.6-1.3-3.8-3.9-4.3 2.6-.5 3.4-1.7 3.9-4.3Z" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
        ),
        mono: true,
    },

    agent: {
        node: (
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4.2" y="7.6" width="15.6" height="11.4" rx="3" />
                <path d="M12 3.2v4.4M8.8 12.6h.01M15.2 12.6h.01" strokeWidth="2.2" />
                <path d="M9.4 16h5.2" />
                <path d="M1.8 11.6v3.4M22.2 11.6v3.4" />
            </g>
        ),
        mono: true,
    },

    audio: {
        node: (
            <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                <path d="M3.4 10.6v2.8M7.6 7.2v9.6M12 3.6v16.8M16.4 8.4v7.2M20.6 11v2" />
            </g>
        ),
        mono: true,
    },

    stream: {
        node: (
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M3.6 7.2h11.2M3.6 12h15M3.6 16.8h9" />
                <path d="M18.4 4.6 21.4 7.6 18.4 10.6" strokeLinejoin="round" />
            </g>
        ),
        mono: true,
    },

    experiment: {
        node: (
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.4 20.2V9.4M9.8 20.2V4.6M15.2 20.2v-8.4M20.6 20.2V7" />
            </g>
        ),
        mono: true,
    },

    auth: {
        node: (
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2.4 20 5.6v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6L12 2.4Z" />
                <path d="M8.6 12.1 11 14.5l4.6-4.6" />
            </g>
        ),
        mono: true,
    },

    cloud: {
        node: (
            <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 18.4a4.4 4.4 0 0 1-.5-8.77 5.6 5.6 0 0 1 10.75-1.2A4.3 4.3 0 0 1 17.6 18.4H7Z" />
            </g>
        ),
        mono: true,
    },

    code: FALLBACK,
};

/* ── Label → glyph resolution ────────────────────────────────────────────── */

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Ordered so the most specific substrings win. */
const rules: [test: string, key: string][] = [
    ['nextjs', 'nextjs'],
    ['reactservercomponents', 'react'],
    ['react', 'react'],
    ['typescript', 'typescript'],
    ['tailwind', 'tailwind'],
    ['vite', 'vite'],
    ['vercel', 'vercel'],
    ['anthropic', 'anthropic'],
    ['claude', 'anthropic'],
    ['openrouter', 'openrouter'],
    ['openai', 'openai'],
    ['gpt', 'openai'],
    ['cursor', 'cursor'],
    ['deepgram', 'deepgram'],
    ['firebase', 'firebase'],
    ['firestore', 'firebase'],
    ['supabase', 'supabase'],
    ['postgres', 'postgres'],
    ['docker', 'docker'],
    ['telegram', 'telegram'],
    ['graphql', 'graphql'],
    ['express', 'express'],
    ['nodejs', 'node'],
    ['shopify', 'shopify'],
    ['liquid', 'shopify'],
    ['growthbook', 'growthbook'],
    ['sentry', 'sentry'],
    ['jest', 'jest'],
    ['lemonsqueezy', 'lemonsqueezy'],
    ['webaudio', 'audio'],
    ['audio', 'audio'],
    ['voice', 'audio'],
    ['serversentevents', 'stream'],
    ['sse', 'stream'],
    ['streaming', 'stream'],
    ['realtime', 'stream'],
    ['rag', 'rag'],
    ['retrieval', 'rag'],
    ['vector', 'rag'],
    ['embedding', 'rag'],
    ['agent', 'agent'],
    ['oauth', 'auth'],
    ['auth', 'auth'],
    ['abtesting', 'experiment'],
    ['experiment', 'experiment'],
    ['analytics', 'experiment'],
    ['cro', 'experiment'],
    ['cloud', 'cloud'],
    ['infra', 'cloud'],
    ['serverless', 'cloud'],
    ['llm', 'ai'],
    ['prompt', 'ai'],
    ['ai', 'ai'],
];

export function resolveTech(label: string): string {
    const n = norm(label);
    for (const [test, key] of rules) if (n.includes(test)) return key;
    return 'code';
}

export default function TechIcon({
    name,
    size = 14,
    ...props
}: { name: string; size?: number } & SVGProps<SVGSVGElement>) {
    const glyph = glyphs[resolveTech(name)] ?? FALLBACK;
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            className={glyph.mono ? 'text-ink-muted' : undefined}
            {...props}
        >
            {glyph.node}
        </svg>
    );
}
