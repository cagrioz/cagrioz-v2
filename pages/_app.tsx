import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import Script from 'next/script';
import Layout from '../components/layout/Layout';

export default function App({ Component, pageProps }: AppProps) {
    return (
        <>
            <Head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#F7F9FC" />
            </Head>
            {process.env.NEXT_PUBLIC_VERCEL_ENV === 'production' && (
                <Script
                    src="https://datafa.st/js/script.cookieless.js"
                    data-website-id="dfid_45tT3w0ujMNIEhWTSsX3t"
                    data-domain="cagrioz.com"
                    strategy="afterInteractive"
                />
            )}
            <Layout>
                <Component {...pageProps} />
            </Layout>
        </>
    );
}
