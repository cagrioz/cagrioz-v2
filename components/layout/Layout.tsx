import type { ReactNode } from 'react';
import { fontVariables } from '../../lib/fonts';
import Nav from './Nav';
import Footer from './Footer';

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className={`${fontVariables} font-sans min-h-screen bg-paper`}>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:left-4 focus:top-4 focus:btn focus:btn-primary"
            >
                Skip to content
            </a>
            <Nav />
            <main id="main">{children}</main>
            <Footer />
        </div>
    );
}
