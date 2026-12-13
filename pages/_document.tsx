import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                <link rel="icon" href="/favicon.ico?v=co2" sizes="16x16 32x32 48x48" />
                <link rel="icon" type="image/svg+xml" href="/icon.svg?v=co2" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=co2" />
                <link rel="manifest" href="/site.webmanifest?v=co2" />
                {/* Ensure content is visible if JS is disabled (reveal animations rely on JS). */}
                <noscript>
                    <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
                </noscript>
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
