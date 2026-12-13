import type { NextPage } from 'next';
import Seo from '../components/Seo';
import Hero from '../components/home/Hero';
import Ticker from '../components/home/Ticker';
import Capabilities from '../components/home/Capabilities';
import Products from '../components/home/Products';
import Reviews from '../components/home/Reviews';
import Timeline from '../components/home/Timeline';
import About from '../components/home/About';
import Contact from '../components/home/Contact';
import { site } from '../data/site';

const Home: NextPage = () => {
    const personLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.fullName,
        alternateName: site.name,
        jobTitle: site.role,
        knowsAbout: ['AI agents', 'Full-stack development', 'Conversion rate optimization', 'Retrieval-augmented generation'],
        url: site.url,
        email: `mailto:${site.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'İzmir', addressCountry: 'TR' },
        sameAs: [
            'https://github.com/cagrioz',
            'https://www.linkedin.com/in/cagrioz',
            site.upwork.url,
            'https://twitter.com/cagrioz30',
        ],
    };

    return (
        <>
            <Seo />
            <script
                type="application/ld+json"
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
            />
            <Hero />
            <Ticker />
            <Products />
            <Capabilities />
            <Reviews />
            <Timeline />
            <About />
            <Contact />
        </>
    );
};

export default Home;
