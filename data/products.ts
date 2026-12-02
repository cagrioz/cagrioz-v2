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
        tagline: 'A Google Ads agent that brings the account review to you.',
        short: 'Sidely checks your Google Ads account and sends a brief to Telegram or Slack. You can ask what changed, see the reasoning behind a recommendation and decide whether to approve it.',
        summary: 'Sidely connects a Google Ads account with the context of the business behind it. It investigates changes in spend and performance and brings its findings into the chat where the owner works.',
        category: 'AI SaaS · Google Ads',
        role: 'Founder & engineer',
        period: '2026',
        status: 'Live',
        url: 'https://getsidely.com',
        urlLabel: 'getsidely.com',
        accent: '#4D7000',
        coverKind: 'image',
        cover: {
            src: '/media/sidely/google-ads.webp',
            alt: 'Sidely’s Google Ads agent checks account performance and asks for approval in Telegram or Slack.',
        },
        gallery: [],
        contributions: [
            'Connected Google Ads account data to conversational reporting and scheduled briefs.',
            'Designed the approval flow so the account owner can review recommendations in context.',
        ],
        build: [
            {
                heading: 'From an account change to a decision',
                body: ['A scheduled review gives the owner a starting point. They can follow up on a change in spend or performance, see the proposed next step and review it in chat.'],
            },
        ],
        tech: ['Google Ads API', 'TypeScript', 'Next.js', 'Supabase / Postgres', 'Telegram', 'Slack'],
        demonstrates: ['Product ownership', 'AI tool use', 'Approval workflows'],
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
