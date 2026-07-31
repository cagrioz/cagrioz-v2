import type { Product } from './types';

export const products: Product[] = [
    {
        slug: 'audiancer',
        name: 'Audiancer',
        tagline: 'Turn a comment section into an audience-research report.',
        short: 'Turns a post’s comment section into an audience-intelligence report — hooks, angles, objections, and post ideas in seconds.',
        summary:
            'Paste a link to a YouTube, TikTok, Instagram, or X post. Audiancer reads the entire comment section and returns a structured brief — sentiment, emotions, recurring pain points, demand signals, top comments, and a full content action plan — in seconds. It replaces an hour of manual audience research.',
        category: 'AI SaaS · Audience intelligence',
        role: 'Solo engineer & product owner',
        roleNote: 'Designed and built the whole product — ~80% of commits over two years, with one part-time collaborator.',
        period: '2024 — present',
        status: 'Live',
        url: 'https://www.audiancer.com',
        urlLabel: 'audiancer.com',
        accent: '#7C3AED',
        logo: '/media/audiancer/logo.png',
        coverKind: 'cover',
        cover: {
            src: '/media/audiancer/cover.webp',
            alt: 'Audiancer — AI comment intelligence: the product landing page on a MacBook, alongside its React, Next.js, Tailwind and TypeScript stack',
        },
        gallery: [
            { src: '/media/audiancer/sentiment.png', alt: 'Sentiment analysis view with highlighted comments', dark: true },
            { src: '/media/audiancer/emotions.png', alt: 'Overall emotion detection with positive, negative and neutral breakdown', dark: true },
            { src: '/media/audiancer/content-ideas.png', alt: 'AI-generated content ideas derived from the comment section', dark: true },
            { src: '/media/audiancer/quality.png', alt: 'Ranked quality-improvement suggestions with an impact score', dark: true },
        ],
        contributions: [
            'Built the product end to end — Next.js frontend, the AI analysis pipeline, four social-platform integrations, Firebase auth + Firestore, and Lemon Squeezy subscription billing.',
            'Engineered the analysis engine around strict-JSON prompt contracts so a live UI never breaks on malformed model output, with like-weighting, anti-hallucination grounding, and a tiered fast/max model strategy.',
            'Shipped the full product loop most solo builds never finish: token-metered billing, A/B-tested landing pages, funnel analytics, onboarding, and a lifecycle email engine on scheduled functions.',
        ],
        build: [
            {
                heading: 'The product',
                body: [
                    'Marketers and creators sit on a goldmine they never mine: their own comment sections. Reading a few hundred comments by hand to figure out what an audience actually feels, wants, and objects to takes the better part of an hour — so most people never do it.',
                    'Audiancer collapses that into one paste. Drop in a post URL from YouTube, TikTok, Instagram, or X and it pulls every comment, weighs them, and returns a decision-ready brief: overall sentiment, an emotion breakdown, the pain points and requests that keep recurring, the highest-signal comments, and an Audience Action Plan — demand-scored post ideas, hooks, an objection-to-content map, and a swipe file of the audience’s own language — exportable to PDF.',
                ],
            },
            {
                heading: 'Applied AI, not an API wrapper',
                body: [
                    'The hard part of a product like this is keeping a live UI reliable on top of a probabilistic model. Every analysis is a set of strictly-specified JSON contracts, so malformed model output degrades gracefully instead of crashing the report. Comments are weighted by likes, prompts are grounded against inventing signals — confidence drops when the evidence is thin — and there’s a guardrail against quoting raw user comments back out.',
                    'A tiered model strategy keeps it economical: a fast model handles the default path, a stronger one powers a “max” mode that costs more tokens. The whole thing is metered so cost tracks usage.',
                ],
            },
            {
                heading: 'Reliability around flaky data',
                body: [
                    'Comments come from third-party providers that rate-limit, time out, and occasionally disappear. The pipeline wraps them in unit-tested exponential-backoff retries, minimum-signal thresholds, and provider migrations when a source degrades. Sentry runs across client, server, and edge so production issues surface fast.',
                    'Around the core sit the parts a solo build usually skips: subscription billing with token metering, A/B-tested landing pages, funnel analytics, dynamic social images, an onboarding tour, and a lifecycle email system running on scheduled functions.',
                ],
            },
        ],
        tech: [
            'Next.js',
            'React',
            'TypeScript',
            'OpenAI',
            'LLM pipelines',
            'Firebase / Firestore',
            'Tailwind CSS',
            'Lemon Squeezy',
            'Sentry',
        ],
        demonstrates: [
            'End-to-end product ownership',
            'Applied AI product engineering',
            'Reliability & monetization',
        ],
    },

    {
        slug: 'sidely',
        name: 'Sidely',
        tagline: 'Hosted AI agents that work while you sleep — no infrastructure required.',
        short: 'Hosted AI agents that do real background work — news, inbox, ads — and deliver it to your Telegram. No infra required.',
        summary:
            'Sidely lets anyone run a private, always-on AI agent that does real background work — morning news briefs, ad-account monitoring, inbox triage, research — and delivers it as short messages in Telegram. The customer never touches servers, containers, cron, or model keys. Pick an agent, describe what you want in plain English, connect a channel, done.',
        category: 'AI SaaS · Agent platform',
        role: 'Product & founding engineer',
        roleNote: 'Led product and built the entire frontend/experience layer on a two-person team; a collaborator led the container backend.',
        period: '2026',
        status: 'Live',
        url: 'https://www.getsidely.com',
        urlLabel: 'getsidely.com',
        accent: '#FF5C4D',
        logo: '/media/sidely/openclaw-logo.svg',
        coverKind: 'cover',
        cover: {
            src: '/media/sidely/cover.webp',
            alt: 'Sidely — Sidekick AI agent: the product landing page on a MacBook, alongside its React, Next.js, Tailwind and TypeScript stack',
        },
        gallery: [
            { src: '/media/sidely/newsclaw-lockscreen.png', alt: 'A Sidely agent notification on a phone lock screen' },
            { src: '/media/sidely/newsclaw.png', alt: 'The AI News Reporter agent' },
            { src: '/media/sidely/mail-manager.png', alt: 'The AI Mail Manager agent' },
        ],
        contributions: [
            'Led product and built the entire frontend/experience layer — marketing site, per-agent landing pages, onboarding, channel pairing, and the dashboard — in Next.js with a token-driven design system.',
            'Turned a hosted agent runtime into a legible product: a lineup of specialist agents with clear jobs (news reporter, Meta-ads monitor, mail manager, build-your-own), plus the positioning and copy that make it understandable.',
            'Wired the frontend into real infrastructure: trial/checkout, Meta & Gmail OAuth, Telegram pairing, model selection, and full agent lifecycle controls on Supabase auth + Postgres.',
        ],
        build: [
            {
                heading: 'The problem it hides',
                body: [
                    'Persistent, execution-capable AI agents are genuinely useful and genuinely hard to run: per-user containers, a provisioner, schedulers, OAuth to third-party accounts, model keys, and an agent runtime that has to stay isolated and auditable. Almost nobody outside of engineering will ever stand that up themselves.',
                    'Sidely’s bet is that the buyer should never see any of it. My job was the layer that makes a container-orchestration product feel like a sixty-second consumer signup — the site, the agent lineup, onboarding, pairing a Telegram channel, and the dashboard where agents are configured and controlled.',
                ],
            },
            {
                heading: 'Making it legible',
                body: [
                    'The underlying runtime is general-purpose, which is exactly why it’s hard to sell. The product work was turning “hosted agent runtime” into a set of specific jobs people recognise: an AI news reporter that replaces a noisy feed with a calm morning brief, a Meta-ads monitor that flags wasted spend, a mail manager that surfaces the emails that need a reply, and a blank build-your-own agent for everyone else.',
                    'That meant owning the positioning and copy as much as the code — per-agent landing pages, comparison tables, and an onboarding flow that captures preferences in plain English and pairs a chat channel without the user ever meeting a config file.',
                ],
            },
            {
                heading: 'Frontend into infrastructure',
                body: [
                    'The experience layer is a modern Next.js App Router build — React Server Components and Server Actions, a token-driven design system, phone-chat demos, and a dashboard for the full agent lifecycle: trial and checkout, connecting a Meta or Gmail account over OAuth, pairing Telegram, choosing a model, and pausing or resuming agents.',
                    'All of it sits on Supabase auth and Postgres and talks to a remote provisioner API. A second engineer owned that container/provisioner backend; I owned product and everything the customer touches.',
                ],
            },
        ],
        tech: [
            'Next.js',
            'TypeScript',
            'LLM agents',
            'Retrieval / RAG',
            'Docker',
            'Supabase / Postgres',
            'OpenRouter',
            'OAuth 2.0',
            'React Server Components',
            'Tailwind CSS',
            'Telegram',
        ],
        demonstrates: [
            'Making complex infra understandable',
            'Product thinking & positioning',
            'Conversion-focused frontend',
        ],
    },

    {
        slug: 'qwispr',
        name: 'Qwispr',
        tagline: 'A real-time AI coach that whispers what to say next — live, on the call.',
        short: 'A real-time AI call assistant that whispers private, contextual suggestions — live, while you’re on the call.',
        summary:
            'Qwispr listens during a live call and privately suggests what to say, what to ask next, and what to watch out for — a calm column of guidance only you can see. When the call ends it writes a summary: key points, objections, buying signals, missed opportunities, and a follow-up draft.',
        category: 'AI product · Real-time voice',
        role: 'Sole developer & creator',
        roleNote: 'Built solo (32 of 33 commits) as a working prototype under Wehense Labs.',
        period: '2026',
        status: 'Prototype',
        url: 'https://qwispr.vercel.app',
        urlLabel: 'qwispr.vercel.app',
        accent: '#8B5CF6',
        logo: '/media/qwispr/logo.png',
        coverKind: 'cover',
        cover: {
            src: '/media/qwispr/cover.webp',
            alt: 'Qwispr — AI call intelligence: the product landing page on a MacBook, alongside its React, Next.js, Tailwind and TypeScript stack',
        },
        gallery: [],
        contributions: [
            'Built a browser-native, dual-stream real-time pipeline: two live audio streams → two parallel transcription sockets → a fast LLM over server-sent events → structured guidance cards, in under two seconds.',
            'Solved speaker attribution without diarization (one stream per speaker = perfect labels) and a three-tier trigger system that only calls the model when it’s actually worth it.',
            'Shipped the full shell — onboarding, live-call view, post-call AI summary, billing — plus a Test Mode that replays a scripted call so the whole pipeline demos with zero setup.',
        ],
        build: [
            {
                heading: 'The idea',
                body: [
                    'On a hard call — a negotiation, a sales conversation, a tricky interview — the help you want isn’t a transcript afterwards. It’s a quiet nudge in the moment: ask this, watch out for that, you missed the thing they just said.',
                    'Qwispr is that nudge. It sits beside the call as a private column of guidance cards — say this, ask this, watch out — that only the user sees, and never speaks, types, or joins the meeting itself. After the call it writes the summary and a follow-up draft.',
                ],
            },
            {
                heading: 'The real-time engineering',
                body: [
                    'The interesting problem is latency and attribution. Qwispr captures two separate audio streams — the user and the other party — and opens a parallel streaming-transcription socket for each. Two streams instead of one means speaker labels are correct by construction, no diarization guesswork.',
                    'A three-tier trigger decides when to think: immediately when a speaker finishes, early when a critical keyword appears mid-sentence, and on a safety interval otherwise — skipping silent windows entirely. A rolling 90-second window of context goes to a fast model that streams structured guidance back over SSE, so a card appears in under two seconds.',
                ],
            },
            {
                heading: 'Honest about maturity',
                body: [
                    'This is a working prototype, not a shipped GA product — auth is mocked and there’s no persistence yet, and it needs a virtual audio device on macOS to capture the other side of a call. Those are known, documented limits.',
                    'The value it demonstrates is the part that’s real and hard: a low-latency, browser-native, dual-stream pipeline and the product judgement to make live AI guidance feel calm instead of distracting.',
                ],
            },
        ],
        tech: [
            'React',
            'TypeScript',
            'Anthropic Claude',
            'Web Audio API',
            'Deepgram (streaming)',
            'Server-Sent Events',
            'Express',
        ],
        demonstrates: [
            'Low-latency real-time systems',
            'Novel AI product concept',
            'Solo full-stack build',
        ],
    },
];

export function getProduct(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}
