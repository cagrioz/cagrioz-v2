import Link from 'next/link';
import Seo from '../components/Seo';
import { ArrowRight } from '../components/ui/Icon';

export default function NotFound() {
    return (
        <>
            <Seo title="Page not found" path="/404" />
            <section className="min-h-[70vh] flex items-center">
                <div className="shell">
                    <p className="eyebrow-index">404</p>
                    <h1 className="mt-5 font-display text-display-lg text-ink max-w-2xl">
                        This page wandered off.
                    </h1>
                    <p className="mt-5 text-lg text-ink-body max-w-prose">
                        The link may be old or mistyped. Let’s get you back to the work.
                    </p>
                    <Link href="/" className="btn btn-primary mt-8">
                        Back home
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    );
}
