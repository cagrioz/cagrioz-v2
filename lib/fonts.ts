import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Instrument_Serif } from 'next/font/google';

// Modern geometric sans for UI + headings (Vercel Geist).
export const sans = GeistSans;

// Technical labels, eyebrows, metadata.
export const mono = GeistMono;

// Elegant serif used only for italic accent words in headlines.
export const serif = Instrument_Serif({
    subsets: ['latin'],
    weight: '400',
    style: ['normal', 'italic'],
    variable: '--font-serif',
    display: 'swap',
    fallback: ['Georgia', 'Times New Roman', 'serif'],
});

export const fontVariables = `${GeistSans.variable} ${GeistMono.variable} ${serif.variable}`;
