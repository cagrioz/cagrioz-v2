const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
        './data/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                // Modern cool "light studio" base
                paper: '#F7F9FC',
                'paper-raised': '#FFFFFF',
                'paper-sunk': '#EEF2F9',
                ink: '#0F172A',
                'ink-body': '#475569',
                'ink-muted': '#64748B',
                line: 'rgba(15, 23, 42, 0.08)',
                'line-strong': 'rgba(15, 23, 42, 0.16)',
                // Brand gradient stops
                'brand-cyan': '#22D3EE',
                'brand-indigo': '#6366F1',
                'brand-violet': '#8B5CF6',
                // `flame` kept as the single solid accent (now indigo)
                flame: '#6366F1',
                'flame-ink': '#4F46E5',
                // Dark "night" panels
                noir: '#0B1120',
                'noir-raised': '#141C30',
                bone: '#EEF2FB',
                'bone-muted': '#94A3B8',
                'bone-line': 'rgba(255, 255, 255, 0.10)',
            },
            fontFamily: {
                sans: ['var(--font-geist-sans)', ...defaultTheme.fontFamily.sans],
                display: ['var(--font-geist-sans)', ...defaultTheme.fontFamily.sans],
                serif: ['var(--font-serif)', 'Georgia', 'serif'],
                mono: ['var(--font-geist-mono)', ...defaultTheme.fontFamily.mono],
            },
            fontSize: {
                'display-xl': ['clamp(2.5rem, 1.4rem + 4.4vw, 5.25rem)', { lineHeight: '1.03', letterSpacing: '-0.03em' }],
                'display-lg': ['clamp(2.4rem, 1.4rem + 4vw, 4.75rem)', { lineHeight: '1.03', letterSpacing: '-0.028em' }],
                'display-md': ['clamp(2rem, 1.4rem + 2.6vw, 3.25rem)', { lineHeight: '1.06', letterSpacing: '-0.025em' }],
                'display-sm': ['clamp(1.6rem, 1.2rem + 1.5vw, 2.25rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
            },
            maxWidth: {
                shell: '78rem',
                prose: '40rem',
            },
            letterSpacing: {
                label: '0.14em',
            },
            borderRadius: {
                '4xl': '2rem',
            },
            boxShadow: {
                soft: '0 1px 2px rgba(15,23,42,0.04), 0 12px 32px -12px rgba(15,23,42,0.12)',
                lift: '0 2px 4px rgba(15,23,42,0.04), 0 24px 48px -20px rgba(15,23,42,0.22)',
                glow: '0 20px 60px -20px rgba(99,102,241,0.45)',
            },
            transitionTimingFunction: {
                editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
            },
            keyframes: {
                pulseDot: {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '50%': { opacity: '0.4', transform: 'scale(0.8)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                drift: {
                    '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
                    '50%': { transform: 'translate3d(2%, -3%, 0) scale(1.06)' },
                },
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(var(--marquee-shift, -50%))' },
                },
                marqueeUp: {
                    '0%': { transform: 'translateY(0)' },
                    '100%': { transform: 'translateY(-50%)' },
                },
                // Claude sunburst: a pulse of light chases around the rays
                ray: {
                    '0%, 55%, 100%': { opacity: '0.42', transform: 'scaleY(0.84)' },
                    '18%': { opacity: '1', transform: 'scaleY(1.06)' },
                },
                // Soft bloom behind the sunburst
                glowPulse: {
                    '0%, 100%': { opacity: '0.16', transform: 'scale(0.9)' },
                    '50%': { opacity: '0.32', transform: 'scale(1.1)' },
                },
                // Job-success meter fills once on load
                meter: {
                    '0%': { transform: 'scaleX(0)' },
                    '100%': { transform: 'scaleX(1)' },
                },
                caret: {
                    '0%, 45%': { opacity: '1' },
                    '50%, 95%': { opacity: '0' },
                },
                // Timeline badge earning its place: a ring snaps outward once
                ignite: {
                    '0%': { transform: 'scale(0.7)', opacity: '0.55' },
                    '100%': { transform: 'scale(2.3)', opacity: '0' },
                },
            },
            animation: {
                pulseDot: 'pulseDot 2.2s ease-in-out infinite',
                float: 'float 6s ease-in-out infinite',
                drift: 'drift 16s ease-in-out infinite',
                marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
                marqueeUp: 'marqueeUp var(--marquee-duration, 30s) linear infinite',
                ray: 'ray 2.2s ease-in-out infinite',
                glowPulse: 'glowPulse 3.6s ease-in-out infinite',
                meter: 'meter 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both',
                caret: 'caret 1.1s steps(1) infinite',
                ignite: 'ignite 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            },
        },
    },
    plugins: [],
};
