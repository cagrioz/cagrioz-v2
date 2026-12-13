import Head from 'next/head';
import { site } from '../data/site';

interface SeoProps {
    title?: string;
    description?: string;
    path?: string;
    image?: string;
}

export default function Seo({ title, description, path = '', image = '/og.png?v=co2' }: SeoProps) {
    const fullTitle = title ? `${title} — ${site.name}` : site.metaTitle;
    const desc = description ?? site.metaDescription;
    const url = `${site.url}${path}`;
    const img = image.startsWith('http') ? image : `${site.url}${image}`;

    return (
        <Head>
            <title>{fullTitle}</title>
            <meta name="description" content={desc} />
            <meta name="author" content={site.fullName} />
            <link rel="canonical" href={url} />

            <meta property="og:type" content="website" />
            <meta property="og:site_name" content={site.name} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={desc} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={img} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={desc} />
            <meta name="twitter:image" content={img} />
            <meta name="twitter:creator" content="@cagrioz30" />
        </Head>
    );
}
