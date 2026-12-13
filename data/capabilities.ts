export interface Capability {
    title: string;
    body: string;
    icon: string;
}

export const capabilities: Capability[] = [
    {
        title: 'AI agents & integrations',
        icon: 'anthropic',
        body: 'Connect an agent to product APIs, schedule its work and give people a chance to review changes before they run.',
    },
    {
        title: 'Growth engineering & CRO',
        icon: 'experiment',
        body: 'Map where users leave a funnel, instrument the next step and run A/B tests on onboarding, trials and checkout.',
    },
    {
        title: 'Full-stack development',
        icon: 'code',
        body: 'Build React and Next.js interfaces, TypeScript services and Node.js APIs, including billing and background jobs.',
    },
    {
        title: 'Retrieval & RAG',
        icon: 'rag',
        body: 'Retrieve relevant passages with PostgreSQL and pgvector, cite sources and flag questions the evidence cannot answer.',
    },
    {
        title: 'AI product interfaces',
        icon: 'react',
        body: 'Design how people edit a result, change models and recover when a long-running generation fails or times out.',
    },
    {
        title: 'Analytics & attribution',
        icon: 'postgres',
        body: 'Trace revenue back to the right channel and test how reports handle small samples and missing data.',
    },
];
