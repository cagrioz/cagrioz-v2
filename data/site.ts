export const site = {
    name: 'Cagri Ozarpaci',
    fullName: 'Çağrı Özarpacı',
    initials: 'CÖ',
    role: 'Product Engineer',
    location: 'Izmir, Turkey — remote',
    email: 'devcagri@gmail.com',
    whatsapp: '+905423551213',
    whatsappDisplay: '+90 542 355 12 13',
    domain: 'cagrioz.com',
    url: 'https://cagrioz.com',
    availability: 'Available for new work',
    years: '9 years',
    upwork: {
        url: 'https://www.upwork.com/freelancers/ozcagri',
        badge: 'Top Rated Plus',
        jss: '100% Job Success',
        rating: '5.0',
    },
    metaTitle: 'Cagri Ozarpaci — Full-Stack AI Engineer',
    metaDescription:
        'Cagri Ozarpaci is a full-stack AI engineer — LLM apps, RAG, and agents, built end to end. He ships products people actually use, and drops into teams to move fast.',
} as const;

export interface SocialLink {
    label: string;
    href: string;
    handle: string;
    kind: 'github' | 'linkedin' | 'x' | 'medium' | 'email' | 'whatsapp' | 'upwork';
    primary?: boolean;
}

export const socials: SocialLink[] = [
    { label: 'GitHub', href: 'https://github.com/cagrioz', handle: 'cagrioz', kind: 'github', primary: true },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cagrioz', handle: 'in/cagrioz', kind: 'linkedin', primary: true },
    { label: 'Upwork', href: 'https://www.upwork.com/freelancers/ozcagri', handle: 'Top Rated Plus', kind: 'upwork' },
    { label: 'X', href: 'https://twitter.com/cagrioz30', handle: '@cagrioz30', kind: 'x' },
    { label: 'WhatsApp', href: 'https://wa.me/905423551213', handle: '+90 542 355 12 13', kind: 'whatsapp' },
    { label: 'Email', href: 'mailto:devcagri@gmail.com', handle: 'devcagri@gmail.com', kind: 'email', primary: true },
];

export const nav = [
    { label: 'Work', href: '/#products' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Reviews', href: '/#reviews' },
    { label: 'About', href: '/#about' },
];
