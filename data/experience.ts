import type { ClimbStep, Engagement } from './types';

// Recent, substantial client engagements — "joins existing products and ships fast."
export const engagements: Engagement[] = [
    {
        name: 'Meet Eric',
        logo: '/media/logos/meet-eric.png',
        logoWidth: 240,
        logoHeight: 122,
        logoIsMark: true,
        role: 'Tech Lead',
        period: '2026',
        summary: 'Meet Eric helps growth teams trace the customer journey from a website visit to revenue. I lead technical work on the product, including how Eric interprets analytics and explains its findings.',
        contributions: [
            'Tightened reporting so a page comparison uses the selected analytics property and an ad-platform return uses revenue attributed to that platform.',
            'Reviewed changes across the team and added regression coverage for how Eric explains low-volume data.',
        ],
        tech: ['TypeScript', 'Supabase', 'Google Analytics', 'AI agents'],
    },
    {
        name: 'Rentumo',
        logo: '/media/logos/rentumo.svg',
        logoWidth: 200,
        logoHeight: 50,
        role: 'Senior Growth Engineer & Senior Product Manager',
        period: '2026',
        summary: 'Rentumo helps renters find new listings and reach landlords quickly. My work combined product management with hands-on growth engineering.',
        contributions: [
            'Reviewed the UK renter journey from search and listing pages through the contact step, Premium trial and renewal.',
            'Worked with the founding team on product priorities, including the flatshare experience.',
        ],
        tech: ['Product management', 'Funnel analysis', 'Conversion optimization'],
    },
    {
        name: 'Parrot AI',
        role: 'Product / Full-Stack Engineer',
        period: 'Jun — Jul 2026',
        logo: '/media/parrot/logo.png',
        logoIsMark: true,
        logoWidth: 40,
        logoHeight: 40,
        summary:
            'An established consumer AI creation platform — image generation and editing, video, AI voices, memes, and talking photos — used at scale.',
        contributions: [
            'Joined a live, high-traffic product and shipped production frontend improvements within days, working from tickets, product feedback, and Loom walkthroughs alongside a distributed team.',
            'Worked across the AI-creation surface: conversational multi-turn image editing, reference-image workflows, a multi-model picker with model-specific behavior, and the meme generator.',
            'Owned the unglamorous, high-stakes paths — generation progress and async states (in-progress, failed, timeout) and the credits / auto-reload purchase experience — plus localization fallback, responsive work, and production debugging.',
        ],
        tech: ['React', 'React Native', 'TypeScript', 'Next.js', 'AI generation UIs'],
    },
    {
        name: 'Eevy AI',
        role: 'Full-Stack / Growth (CRO) Engineer',
        period: '2025 — 2026',
        logo: '/media/eevy/logo.png',
        logoWidth: 96,
        logoHeight: 27,
        summary:
            'A conversion-optimization engine for Shopify that runs many storefront experiments at once — layouts, reviews, UGC, video, offers — auto-ships winners, and measures lift against a holdout.',
        brands: ['Dentis (7 country stores)'],
        contributions: [
            'Built the customer-facing surfaces: the marketing site (React 19 / Vite / Tailwind) and major parts of the merchant dashboard — content management, an A/B-test editor with live preview, and analytics.',
            'Implemented CRO sections and experiments across Dentis, a Scandinavian brand running seven country stores — bundle pickers, before/after, UGC ordering, social proof, shipping and FAQ redesigns — each wired into an experimentation runtime so changes are measured, not guessed.',
            'Worked in a Figma-to-code, AI-assisted (Cursor + Figma MCP) pipeline, with cross-country sync and QA across markets.',
        ],
        tech: ['React', 'TypeScript', 'Shopify / Liquid', 'GrowthBook', 'Vite', 'Tailwind CSS'],
    },
    {
        name: 'HeliosX Group',
        role: 'Full-Stack / Growth Engineer',
        period: 'Aug 2022 — May 2024',
        logo: '/media/heliosx/heliosx.svg',
        logoWidth: 88,
        logoHeight: 32,
        summary:
            'One of Europe’s largest telehealth groups. Worked across its consumer health brands, building and optimizing patient-facing product.',
        subLogos: [
            { name: 'MedExpress', src: '/media/heliosx/medexpress.png', w: 87, h: 20 },
            { name: 'ZipHealth', src: '/media/heliosx/ziphealth.png', w: 76, h: 20 },
            { name: 'RocketRx', src: '/media/logos/rocketrx.png', w: 102, h: 18 },
            { name: 'Levity', src: '/media/logos/levity.svg', w: 48, h: 20 },
        ],
        contributions: [
            'Turned product designs into high-performance React / Next.js / TypeScript pages across multiple telehealth brands.',
            'Ran A/B tests (Amplitude Experiment) and shipped conversion-focused improvements to patient onboarding and checkout.',
            'Built frontend architecture and reusable components, wrote Jest tests, owned GitLab CI/CD, and collaborated across product and engineering.',
        ],
        tech: ['React', 'React Native', 'Next.js', 'TypeScript', 'A/B Testing', 'GraphQL', 'Jest'],
    },
];

// The whole arc as one climb — latest on top, foundations at the bottom.
// Step 01 is where the fundamentals come from; everything above it is earned.
export const climb: ClimbStep[] = [
    {
        period: '2026',
        org: 'Meet Eric',
        role: 'Tech Lead',
        note: 'Led engineering work on an AI growth product that connects customer journeys, analytics and revenue.',
        tag: 'Latest',
    },
    {
        period: '2026',
        org: 'Rentumo',
        role: 'Senior Growth Engineer & Senior Product Manager',
        note: 'Brought product management and growth engineering together on a rental search platform, starting with the renter journey and subscription funnel.',
    },
    {
        period: '2026',
        org: 'Parrot AI',
        role: 'Product / Full-Stack Engineer',
        note: 'Dropped into a live, high-traffic consumer AI platform and shipped production frontend within days — multi-turn image editing, model pickers, credits, async generation states.',
    },
    {
        period: '2025 — 2026',
        org: 'Eevy AI',
        role: 'Full-Stack / Growth (CRO) Engineer',
        note: 'Built the marketing site and much of the merchant dashboard for a Shopify conversion engine — plus the storefront experiments it runs across seven country stores.',
    },
    {
        period: '2022 — 2024',
        org: 'HeliosX Group',
        role: 'Full-Stack / Growth Engineer',
        note: 'Nearly two years inside one of Europe’s largest telehealth groups: patient-facing product across four brands, A/B testing, frontend architecture, CI/CD.',
    },
    {
        period: '2021',
        org: 'OSF Digital',
        role: 'Backend Developer',
        note: 'The backend year — an eCommerce REST API with JWT auth and secure transactions, plus caching and a Mocha/Chai test suite.',
    },
    {
        period: '2019',
        org: 'Independent',
        role: 'Went full-time freelance',
        note: 'Started contracting for international startups and teams. Dozens of engagements later: Top Rated Plus on Upwork with 100% Job Success.',
        url: 'https://www.upwork.com/freelancers/ozcagri',
        tag: 'Turning point',
    },
    {
        period: '2017 — 2019',
        org: 'Envato Market',
        role: 'Web Developer — Themes & Templates',
        note: 'Where the fundamentals come from: hand-built themes and templates for a global marketplace, turning design files into fast, responsive, high-Lighthouse sites.',
        tag: 'Base camp',
    },
];

export interface ClientLogo {
    name: string;
    src: string;
    /** intrinsic pixels */
    w: number;
    h: number;
    /** rendered height, tuned so every mark carries the same optical weight */
    box: number;
    /** rendered width cap, so wide wordmarks don't dominate */
    maxW?: number;
    /** coloured tile rather than alpha-cut artwork — don't flatten it to ink */
    tile?: boolean;
}

// Products and teams delivered for as an independent engineer, alongside the
// long-running contracts above (no fabricated dates/metrics).
export const oneOffClients: ClientLogo[] = [
    { name: 'OSF Digital', src: '/media/clients/osf.png', w: 820, h: 115, box: 14, maxW: 84 },
    { name: 'Osmosis by Elsevier', src: '/media/logos/osmosis-mark.png', w: 32, h: 32, box: 21 },
    { name: 'Urbx', src: '/media/logos/urbx.svg', w: 123, h: 30, box: 17, maxW: 84 },
    { name: 'Vesl', src: '/media/logos/vesl.png', w: 284, h: 56, box: 16, maxW: 84 },
    { name: 'RocketRx', src: '/media/logos/rocketrx.png', w: 364, h: 64, box: 16, maxW: 84 },
    { name: 'Levity', src: '/media/logos/levity.svg', w: 96, h: 40, box: 20 },
    { name: 'MedExpress', src: '/media/heliosx/medexpress.png', w: 1110, h: 254, box: 17, maxW: 84 },
    { name: 'ZipHealth', src: '/media/heliosx/ziphealth.png', w: 288, h: 76, box: 18, maxW: 84 },
    { name: 'Upwork', src: '/media/clients/upwork.png', w: 320, h: 86, box: 18, maxW: 84 },
];

export const oneOffNote =
    'Plus a long tail of shorter engagements since 2019 — landing pages and funnels, dashboards, API and payment integrations, AI features bolted onto existing apps, and rescue work on builds that stalled. Dozens of them, mostly through Upwork.';
