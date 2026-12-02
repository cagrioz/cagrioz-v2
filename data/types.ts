export interface Shot {
    src: string;
    alt: string;
    caption?: string;
    /** render on a dark plate (product UIs that are dark themed) */
    dark?: boolean;
}

export interface CaseBlock {
    heading: string;
    body: string[];
}

export type ProductStatus = 'Live' | 'Beta' | 'Prototype';

export interface Product {
    slug: string;
    name: string;
    tagline: string;
    /** tight one-liner for the visual homepage card */
    short: string;
    /** plain-language "what it is" */
    summary: string;
    category: string;
    role: string;
    /** honesty note about ownership / team size */
    roleNote?: string;
    period: string;
    status: ProductStatus;
    url?: string;
    urlLabel?: string;
    accent: string;
    logo?: string;
    /** homepage cover visual; qwispr has no screenshots and uses a custom visual */
    cover?: Shot;
    /** 'cover' = self-contained product cover card (own mockup + branding), rendered flush */
    coverKind?: 'image' | 'qwispr' | 'cover';
    gallery: Shot[];
    /** short homepage bullets */
    contributions: string[];
    /** long-form case-study sections */
    build: CaseBlock[];
    tech: string[];
    demonstrates: string[];
}

export interface Engagement {
    name: string;
    role: string;
    period: string;
    logo?: string;
    logoIsMark?: boolean;
    logoWidth?: number;
    logoHeight?: number;
    summary: string;
    contributions: string[];
    tech: string[];
    brands?: string[];
    subLogos?: { name: string; src: string; w: number; h: number }[];
}

/** One earned step on the vertical "climb" timeline — latest first. */
export interface ClimbStep {
    period: string;
    role: string;
    org: string;
    note: string;
    url?: string;
    /** small marker pinned to the step: "Latest", "Base camp" … */
    tag?: string;
}
