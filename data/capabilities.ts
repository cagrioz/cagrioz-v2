export interface Capability {
    title: string;
    body: string;
    /** resolved through components/ui/TechIcon */
    icon: string;
}

// Honest capability set, grounded in the real products (Firebase/Supabase backends,
// OpenAI/Claude pipelines, retrieval over comments, hosted agents, CRO experiments).
export const capabilities: Capability[] = [
    {
        title: 'Product engineering',
        icon: 'code',
        body: 'Own a product from a rough idea to a polished, shipped experience — design judgment and code in the same head.',
    },
    {
        title: 'Frontend',
        icon: 'react',
        body: 'React, React Native, Next.js, TypeScript. Design-system-grade UI, real-time and async states, accessible and fast.',
    },
    {
        title: 'Backend & infra',
        icon: 'postgres',
        body: 'Node.js APIs, Postgres & Firebase, auth, payments, background jobs, containers, and the cloud products actually run on.',
    },
    {
        title: 'AI engineering',
        icon: 'rag',
        body: 'LLM apps, RAG and retrieval pipelines, agents, streaming, and prompt systems built to stay reliable in production.',
    },
    {
        title: 'CRO & growth',
        icon: 'experiment',
        body: 'A/B testing and experimentation wired into the build, so shipped changes move a real metric.',
    },
    {
        title: 'AI-native workflow',
        icon: 'anthropic',
        body: 'I live in Claude Code and Cursor, keep up with new models, and use that to ship more, faster.',
    },
];
