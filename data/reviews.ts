export interface Review {
    name: string;
    initials?: string;
    role: string;
    quote: string;
    short?: string;
}

// Excerpts from five-star Upwork feedback. Use a role when no public name is available.
export const reviews: Review[] = [
    {
        name: 'Max N.',
        initials: 'MN',
        role: 'Web development · 2024',
        quote: 'They were professional, communicative, and always on time. What really stood out was their attention to detail…',
        short: 'They were professional, communicative, and always on time.',
    },
    {
        name: 'CRO agency',
        role: 'JavaScript development · 2026',
        quote: 'Dogu was quick and responsive. He showed knowledge and a genuine interest for the outcome of the project which reflected in his work.',
        short: 'Dogu was quick and responsive.',
    },
    {
        name: 'Ryan A.',
        initials: 'RA',
        role: 'Web development · 2023',
        quote: 'Cagri is a great developer, great communicator, takes initiative and makes sure the job is done promptly and to great quality.',
    },
    {
        name: 'Upwork client',
        role: 'Web redesign · 2024',
        quote: 'Just a wonderful experience with a very professional and skilled individual!',
    },
    {
        name: 'Ben M.',
        initials: 'BM',
        role: 'Theme development · 2022',
        quote: 'Cagri was great to work with. Spectacular project communication…',
        short: 'Cagri was great to work with.',
    },
    {
        name: 'Upwork client',
        role: 'Full-stack development · 2026',
        quote: 'Very happy with the work we completed with Cagri!',
        short: 'Very happy with the work we completed with Cagri!',
    },
    {
        name: 'Haixiao H.',
        initials: 'HH',
        role: 'Performance optimization · 2019',
        quote: 'If you ask me, would I recommend him to my friends? Absolutely yes.',
    },
    {
        name: 'Luis Eliezer O.',
        initials: 'LO',
        role: 'Layout & UI · 2022',
        quote: 'Amazing professional! Great communication throughout the entire process.',
        short: 'Great communication throughout the entire process.',
    },
    {
        name: 'Upwork client',
        role: 'Project support · 2022',
        quote: 'He understood the tasks quickly, communicated sufficiently and produced high quality outcomes which added value to me. I would certainly hire him again.',
        short: 'I would certainly hire him again.',
    },
    {
        name: 'Marin P.',
        initials: 'MP',
        role: 'React & TypeScript · 2022',
        quote: "I can't say enough about the excellent work that Cagri has been doing.",
    },
    {
        name: 'Eren A.',
        initials: 'EA',
        role: 'Web design · 2024',
        quote: 'What a team to work with - professional, supportive and always found solutions to any issues.',
    },
    {
        name: 'Upwork client',
        role: 'Custom theme & CSS · 2026',
        quote: 'Excellent to work with!',
    },
    {
        name: 'Raed H.',
        initials: 'RH',
        role: 'Project support · 2022',
        quote: 'Very professional, understands exactly what is required, adds value in delivery and complete tasks on time.',
    },
    {
        name: 'S B.',
        initials: 'SB',
        role: 'Figma to WordPress · 2022',
        quote: 'Absolute pleasure working together and would highly recommend Cagri to anyone looking for a highly talented developer.',
    },
];
