export interface Review {
    name: string;
    initials: string;
    role: string;
    quote: string;
}

// Real Upwork client reviews (verbatim), as published on cagrioz's own studio site.
export const reviews: Review[] = [
    {
        name: 'Ryan A.',
        initials: 'RA',
        role: 'Web Development',
        quote: 'Cagri is a great developer, great communicator, takes initiative and makes sure the job is done promptly and to great quality.',
    },
    {
        name: 'Eren A.',
        initials: 'EA',
        role: 'Web Design · 2024',
        quote: 'Professional, supportive, and always found solutions to any issue. Highly recommend — looking forward to engaging again.',
    },
    {
        name: 'Luis Eliezer O.',
        initials: 'LO',
        role: 'Layout & UI · 2022',
        quote: 'Amazing professional. Great communication throughout — it was a pleasure and I look forward to cooperating again.',
    },
    {
        name: 'Ben M.',
        initials: 'BM',
        role: 'Theme Development · 2022',
        quote: 'Spectacular project communication. Understood the brief and was quick to resolve and revise as needed.',
    },
    {
        name: 'Max N.',
        initials: 'MN',
        role: 'Web Development · 2024',
        quote: 'Couldn’t be more satisfied with the results. Professional, communicative, and always on time.',
    },
    {
        name: 'Raed H.',
        initials: 'RH',
        role: 'React Project · 2022',
        quote: 'Very professional, understands exactly what is required, adds value in delivery and completes tasks on time.',
    },
    {
        name: 'S B.',
        initials: 'SB',
        role: 'Figma to Web · 2022',
        quote: 'Excellent work, really went above and beyond my expectations. Absolute pleasure working together.',
    },
    {
        name: 'Marin P.',
        initials: 'MP',
        role: 'React Engineer · 2022',
        quote: 'I can’t say enough about the excellent work. It was an absolute pleasure to work with.',
    },
    {
        name: 'Haixiao H.',
        initials: 'HH',
        role: 'Speed & Performance · 2019',
        quote: 'Would I recommend Cagri to my friends? Absolutely yes — he went above and beyond, even beyond what was required.',
    },
];
